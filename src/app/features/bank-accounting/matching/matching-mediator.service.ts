import { Injectable } from '@angular/core';
import { RefObject } from '@app/shared/models';
import { BehaviorSubject, Subject } from 'rxjs';

export interface SelectedRefObject extends RefObject {
  selectedbankAccountIds?: number | number[];
}

@Injectable({
  providedIn: 'root',
})
export class MatchingMediatorService {
  public clearSelection$: Subject<void> = new Subject();

  public selectedRefObject: SelectedRefObject;

  private selectedRefObjectSubject = new BehaviorSubject<SelectedRefObject>(null);

  public readonly selectedRefObject$ = this.selectedRefObjectSubject.asObservable();

  public selectRefObject(refObject: SelectedRefObject): void {
    this.selectedRefObject = refObject;
    this.selectedRefObjectSubject.next(refObject);
    this.clearSelection();
  }

  public clearSelection(): void {
    this.clearSelection$.next();
  }
}
