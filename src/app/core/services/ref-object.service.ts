import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService } from '@app/core/services/utils.service';
import { getRefObjectsAll, getRefObjectsLoading, getRefObjectsAccountsLoading } from '@app/core/entities';
import { RefObjActions } from '@app/core/entities/refObjects';
import { NodeTypeIds, RefObject } from '../models';

@Injectable({
  providedIn: 'root',
})
export class RefObjectService {
  isLoading$: Observable<boolean> = null;

  isLoadingRefObjAccounts$: Observable<boolean> = null;

  refObjects: RefObject[] = [];

  refObjects$: BehaviorSubject<RefObject[]> = new BehaviorSubject([]);

  constructor(private utilsService: UtilsService, private store: Store<State>) {
    this.isLoading$ = this.store.select(getRefObjectsLoading);
    this.isLoadingRefObjAccounts$ = this.store.select(getRefObjectsAccountsLoading);

    this.store.select(getRefObjectsAll).subscribe((refObjects) => {
      this.refObjects$.next(refObjects);
      this.refObjects = refObjects;
    });
  }

  load() {
    this.store.dispatch(RefObjActions.RefObjLoad());
  }

  getRefObjectName(id: number): string {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  getRefObjectType(id: number): string {
    return this.utilsService.getRefObjectType(id, this.refObjects);
  }

  isRefObjectTypePerson(id: number) {
    return this.utilsService.getRefObjectType(id, this.refObjects) === NodeTypeIds.RefPerson;
  }

  getRefObjectByID(id: number): RefObject {
    return this.refObjects.find((refObject) => refObject.id === id);
  }

  getRefObjectTaxDeductionQuotas(id: number): { [key: string]: number } {
    return this.getRefObjectByID(id)?.inputTaxDeductionQuotas || null;
  }

  createRefObject(refObject: RefObject) {
    this.store.dispatch(RefObjActions.CreateRefObject({ refObject }));
  }

  updateRefObject(refObject: RefObject) {
    this.store.dispatch(RefObjActions.UpdateRefObject({ refObject }));
  }

  deleteRefObject(id: number) {
    this.store.dispatch(RefObjActions.DeleteRefObject({ id }));
  }

  reload() {
    this.store.dispatch(RefObjActions.RefObjLoadAfterBatchSaving());
  }
}
