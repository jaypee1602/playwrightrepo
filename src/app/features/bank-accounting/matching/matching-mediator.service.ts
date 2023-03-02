import { Injectable } from '@angular/core';
import { RefObject } from '@app/core/models';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MatchingMediatorService {
  public clearSelection$: Subject<void> = new Subject();

  public selectedRefObject: RefObject;

  private selectedRefObjectSubject = new BehaviorSubject<RefObject>(null);

  public readonly selectedRefObject$ = this.selectedRefObjectSubject.asObservable();

  public selectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.selectedRefObjectSubject.next(refObject);
    this.clearSelection();
  }

  public clearSelection(): void {
    this.clearSelection$.next();
  }
}
