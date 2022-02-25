import { Injectable } from '@angular/core';
import { InformationUnit } from '@app/core/models';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WorkflowService {
  private infoUnit$: BehaviorSubject<InformationUnit> = new BehaviorSubject(null);

  setInitInfoUnit(infoUnit: InformationUnit): void {
    this.infoUnit$.next(infoUnit);
  }

  getInitInfoUnit(): Observable<InformationUnit> {
    return this.infoUnit$.asObservable();
  }
}
