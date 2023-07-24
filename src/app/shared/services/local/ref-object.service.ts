import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { State } from '@app/store';
import { UtilsService, LocalStoreService } from '@app/shared/services/local';
import { RefObjectsApiService } from '@app/shared/services/api';

import {
  getRefObjectsAll,
  getRefObjectsLoading,
  getrefObjectsWinAmounts,
  getRefObjectAmountsByType,
  getRefObjectsAccountsLoading,
  getRefObjectsAmountsCalculationLoading,
  getRefObjectErningsAmountsCalculation,
  getRefObjectErningsAmountsCalculationLoading,
  getRefObjectAssetsAmountsCalculation,
  getRefObjectAssetsAmountsCalculationLoading,
} from '@app/store/entities';
import {
  clearRefObjectAmountsCalculation,
  loadRefObjectAmountsCalculation,
  loadRefObjectAssetsAmountsCalculation,
  loadRefObjectErningsAmountsCalculation,
  RefObjActions,
} from '@app/store/entities/refObjects';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';
import { RefObjectAmountTypes } from '@app/features/dashboard/dashboard.constants';
import { AmountChartData } from '@app/shared/components/dashboard-chart-widget/dashboard-chart-widget.component';
import {
  NodeTypeIds,
  RefObject,
  RefObjectAssetsCalculation,
  RefObjectEarningsCalculation,
  RefObjectsAmounts,
} from '../../models';

@Injectable({
  providedIn: 'root',
})
export class RefObjectService {
  isLoading$: Observable<boolean> = null;

  isLoadingRefObjAccounts$: Observable<boolean> = null;

  refObjects: RefObject[] = [];

  refObjects$: BehaviorSubject<RefObject[]> = new BehaviorSubject([]);

  refObjectTypes = NodeTypeIds;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
    private refObjectsApiService: RefObjectsApiService,
    private storeService: LocalStoreService,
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

  public getRefObjectIcon(id: number) {
    switch (this.getRefObjectType(id)) {
      case this.refObjectTypes.RefPerson: {
        return 'mi-user';
      }
      case this.refObjectTypes.RefEnterprise: {
        return 'icon-company';
      }
      case this.refObjectTypes.RefEstate: {
        return 'mi-home';
      }
      default: {
        return '';
      }
    }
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

  public loadRefObjectAmountsCalculation(
    endDate: string,
    startDate: string,
    refObjectAmountTypes: RefObjectAmountTypes,
    refObjectId?: number,
  ): void {
    this.store.dispatch(
      loadRefObjectAmountsCalculation({ refObjectId, endDate, startDate, refObjectAmountTypes }),
    );
  }

  public loadRefObjectErningsAmountsCalculation(
    endDate: string,
    startDate: string,
    refObjectId: number,
  ): void {
    this.store.dispatch(loadRefObjectErningsAmountsCalculation({ refObjectId, endDate, startDate }));
  }

  public loadRefObjectAssetsAmountsCalculation(
    endDate: string,
    startDate: string,
    refObjectId: number,
  ): void {
    this.store.dispatch(loadRefObjectAssetsAmountsCalculation({ refObjectId, endDate, startDate }));
  }

  public getRefObjectErningsAmountsCalculation(): Observable<RefObjectEarningsCalculation> {
    return this.store.select(getRefObjectErningsAmountsCalculation);
  }

  public getRefObjectAssetsAmountsCalculation(): Observable<RefObjectAssetsCalculation> {
    return this.store.select(getRefObjectAssetsAmountsCalculation);
  }

  public getRefObjectErningsAmountsCalculationLoading(): Observable<boolean> {
    return this.store.select(getRefObjectErningsAmountsCalculationLoading);
  }

  public getRefObjectAssetsAmountsCalculationLoading(): Observable<boolean> {
    return this.store.select(getRefObjectAssetsAmountsCalculationLoading);
  }

  public getrefObjectsWinAmounts(): Observable<AmountChartData[]> {
    return this.store
      .select(getrefObjectsWinAmounts)
      .pipe(
        map((refObjectsWinAmount) =>
          refObjectsWinAmount.map((refObjectWinAmount) =>
            this.getrefObjectAmountsCalculation(refObjectWinAmount),
          ),
        ),
      );
  }

  public getRefObjectWinAmount(): Observable<AmountChartData | null> {
    return this.store
      .select(getRefObjectAmountsByType('refObjectWinAmount'))
      .pipe(
        map((refObjectWinAmount) =>
          refObjectWinAmount ? this.getrefObjectAmountsCalculation(refObjectWinAmount) : null,
        ),
      );
  }

  public getRefObjectCostAmount(): Observable<AmountChartData | null> {
    return this.store
      .select(getRefObjectAmountsByType('refObjectCostAmount'))
      .pipe(
        map((refObjectCostAmount) =>
          refObjectCostAmount ? this.getrefObjectAmountsCalculation(refObjectCostAmount) : null,
        ),
      );
  }

  public getRefObjectRevenueAmount(): Observable<AmountChartData | null> {
    return this.store
      .select(getRefObjectAmountsByType('refObjectRevenueAmount'))
      .pipe(
        map((refObjectRevenueAmount) =>
          refObjectRevenueAmount ? this.getrefObjectAmountsCalculation(refObjectRevenueAmount) : null,
        ),
      );
  }

  public getRefObjectsAmountsCalculationLoading(): Observable<boolean> {
    return this.store.select(getRefObjectsAmountsCalculationLoading);
  }

  public clearRefObjectAmountsCalculation(): void {
    this.store.dispatch(clearRefObjectAmountsCalculation());
  }

  private getrefObjectAmountsCalculation(refObjectAmounts: RefObjectsAmounts): AmountChartData {
    const { monthlyAmounts, ...rest } = refObjectAmounts;
    return {
      ...rest,
      yearRatePeriod: {
        months: Object.keys(monthlyAmounts).map((month) => Number(month.slice(6))),
        amounts: Object.values(monthlyAmounts),
      },
    };
  }
}
