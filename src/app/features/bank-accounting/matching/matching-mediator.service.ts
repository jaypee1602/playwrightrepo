import { Injectable } from '@angular/core';
import { RefObject } from '@app/core/models';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MatchingMediatorService {
  public clearSelection$: Subject<void> = new Subject();

  public selectedRefObject: RefObject;

  public selectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.clearSelection();
  }

  public clearSelection(): void {
    this.clearSelection$.next();
  }
}
