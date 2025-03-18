import { BehaviorSubject, map, Observable, Subject, takeUntil, timer } from "rxjs";

interface Entry {
    id: string;
    expiresAt: number;
    early: () => void;
}

export class AutoExpiringSubject<T> {
    private entries$ = new BehaviorSubject<(Entry & T)[]>([]);
    private timers: { [id: string]: Subject<string> } = {};

    constructor(private expirationTimeMs: number = 5000) { }

    add(value: T): void {
        const id = Math.random().toString(36).substring(2);

        const expiresAt = Date.now() + this.expirationTimeMs;

        const currentEntries = this.entries$.getValue();
        const updatedEntries = [
            ...currentEntries.filter(entry => entry.id !== id),
            {
                id,
                expiresAt,
                early: () => {
                    debugger;
                    this.remove(id);
                },
                ...value,
            }
        ];

        this.entries$.next(updatedEntries);

        this.timers[id] = new Subject<string>();
        timer(this.expirationTimeMs).pipe(takeUntil(this.timers[id])).subscribe(() => {
            this.remove(id);
        });
    }

    remove(id: string): void {
        const currentEntries = this.entries$.getValue();
        const updatedEntries = currentEntries.filter(entry => entry.id !== id);
        this.entries$.next(updatedEntries);
    }

    getEntries(): Observable<(Entry & T)[]> {
        return this.entries$.pipe(
            map(entries => {
                const now = Date.now();
                return entries
                    .filter(entry => entry.expiresAt > now)
            })
        );
    }

    getValue(): (Entry & T)[] {
        const now = Date.now();
        return this.entries$
            .getValue()
            .filter(entry => entry.expiresAt > now)
    }
}
