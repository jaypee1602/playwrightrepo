import { Injectable } from '@angular/core';
import { BehaviorSubject, distinct, distinctUntilChanged } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class DashboardService {

    editing$ = new BehaviorSubject<boolean>(false);
    addWidgets$ = new BehaviorSubject<boolean>(false);

    ngOnInit(): void {
        // force addWidgets to false when editing is false
        this.editing$
        .pipe(distinctUntilChanged())
        .subscribe((editing) => {
            if (!editing) {
                this.addWidgets$.next(false);
            }
        });
    }

}