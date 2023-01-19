import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService, ApiService, StoreService, RefObjectsApiService } from '@app/core/services';
import { getRefObjectsAll, getRefObjectsLoading, getRefObjectsAccountsLoading } from '@app/core/entities';
import { RefObjActions } from '@app/core/entities/refObjects';
import { STORED_REFOBJECT_KEY } from '@app/constants/store.constants';
import { NodeTypeIds, RefObject } from '../models';

@Injectable({
  providedIn: 'root',
})
export class RefObjectService {
  isLoading$: Observable<boolean> = null;

  isLoadingRefObjAccounts$: Observable<boolean> = null;

  refObjects: RefObject[] = [];

  refObjects$: BehaviorSubject<RefObject[]> = new BehaviorSubject([]);

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
    private apiService: ApiService,
    private refObjectsApiService: RefObjectsApiService,
    private storeService: StoreService,
  ) {
    this.isLoading$ = this.store.select(getRefObjectsLoading);
    this.isLoadingRefObjAccounts$ = this.store.select(getRefObjectsAccountsLoading);

    this.store.select(getRefObjectsAll).subscribe((refObjects) => {
      this.refObjects$.next(refObjects);
      this.refObjects = refObjects;
    });
  }

  load(): void {
    this.store.dispatch(RefObjActions.RefObjLoad());
  }

  getRefObjectName(id: number): string {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  getRefObjectType(id: number): NodeTypeIds {
    return this.utilsService.getRefObjectType(id, this.refObjects);
  }

  isRefObjectTypePerson(id: number): boolean {
    return this.utilsService.getRefObjectType(id, this.refObjects) === NodeTypeIds.RefPerson;
  }

  getRefObjectByID(id: number): RefObject {
    return this.refObjects.find((refObject) => refObject.id === id);
  }

  getRefObjectTaxDeductionQuotas(id: number): { [key: string]: number } {
    return this.getRefObjectByID(id)?.inputTaxDeductionQuotas || null;
  }

  createRefObject(refObject: RefObject): void {
    this.store.dispatch(RefObjActions.CreateRefObject({ refObject }));
  }

  updateRefObject(refObject: RefObject): void {
    this.store.dispatch(RefObjActions.UpdateRefObject({ refObject }));
  }

  deleteRefObject(id: number): void {
    this.store.dispatch(RefObjActions.DeleteRefObject({ id }));
  }

  reload(): void {
    this.store.dispatch(RefObjActions.RefObjLoadAfterBatchSaving());
  }

  stringifyDate(date: string): string {
    return this.utilsService.stringifyDate(date);
  }

  saveBatchRefObjects(
    refObjects: RefObject[],
  ): Observable<[RefObject, RefObject[]] | RefObject[] | RefObject> {
    return this.refObjectsApiService.saveBatchRefObjects(refObjects);
  }

  getLastStoredRefObjectId(): number {
    return +this.storeService.getPersisted(STORED_REFOBJECT_KEY);
  }

  public getAllRefObjects(): Observable<RefObject[]> {
    return this.store.select(getRefObjectsAll);
  }
}
