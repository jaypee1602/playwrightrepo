import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { catchError, concatMap, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TranslateService } from '@ngx-translate/core';
import { RefObjectsApiService, GeneralApiService } from '@app/shared/services/api';
import { RefObjectAssetsCalculation, RefObjectsAmountsCalculation } from '@app/shared/models';
import { RefObjActions } from './refObjects.actions';

@Injectable()
export class RefObjEffects {
  loadRefObjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.RefObjLoad),
      concatMap(() => this.refObjectsApiService.getAllRefObjects()),
      map((refObjects) => RefObjActions.RefObjLoadSuccess({ refObjects })),
      catchError((error) => of(RefObjActions.RefObjLoadFail({ error }))),
    ),
  );

  public createRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.CreateRefObject),
      mergeMap(({ refObject }) => this.refObjectsApiService.createRefObject(refObject)),
      map((refObject) => RefObjActions.CreateRefObjectSuccess({ refObject })),
      catchError((error) => of(RefObjActions.CreateRefObjectFail({ error }))),
    ),
  );

  public deleteRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.DeleteRefObject),
      switchMap(({ id }) =>
        this.refObjectsApiService.deleteRefObject(id).pipe(
          map(() =>
            RefObjActions.DeleteRefObjectSuccess({
              id,
              successMessage: this.translate.instant('views.notifications.refObjectDeleteSuccess'),
            }),
          ),
          catchError((error) => of(RefObjActions.DeleteRefObjectFail({ error }))),
        ),
      ),
    ),
  );

  public updateRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.UpdateRefObject),
      mergeMap(({ refObject }) => this.refObjectsApiService.updateRefObject(refObject)),
      map((refObject) => RefObjActions.UpdateRefObjectSuccess({ refObject })),
      catchError((error) => of(RefObjActions.UpdateRefObjectFail({ error }))),
    ),
  );

  public loadRefObjectAfterAction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        RefObjActions.RefObjLoadAfterBatchSaving,
        RefObjActions.CreateRefObjectSuccess,
        RefObjActions.DeleteRefObjectSuccess,
        RefObjActions.UpdateRefObjectSuccess,
      ),
      switchMap(() => this.refObjectsApiService.getAllRefObjects()),
      map((refObjects) => RefObjActions.RefObjLoadSuccess({ refObjects })),
      catchError((error) => of(RefObjActions.RefObjLoadFail({ error }))),
    ),
  );

  public initLoadCommonBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.initLoadCommonAccounts),
      mergeMap(() =>
        this.apiService.getCommonBookingAccounts().pipe(
          map(({ accounts }) => RefObjActions.initLoadCommonAccountsSuccess({ accounts })),
          catchError((error) => of(RefObjActions.initLoadCommonAccountsFail({ error }))),
        ),
      ),
    ),
  );

  public loadCommonBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadCommonAccounts),
      mergeMap(() =>
        this.apiService.getCommonBookingAccounts().pipe(
          map(({ accounts }) => RefObjActions.loadCommonAccountsSuccess({ accounts })),
          catchError((error) => of(RefObjActions.loadCommonAccountsFail({ error }))),
        ),
      ),
    ),
  );

  public getBookingAccountsByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadBookingAccounts),
      mergeMap(({ refObjectId }) =>
        this.refObjectsApiService.getAccountsByRefObjectId(refObjectId).pipe(
          map(({ accounts }) => RefObjActions.loadBookingAccountsSuccess({ refObjectId, accounts })),
          catchError((error) => of(RefObjActions.loadBookingAccountsFail({ error }))),
        ),
      ),
    ),
  );

  public getBookingAccountsTotalsByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadBookingAccountsTotals),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getAccountAmounts(refObjectId, startDate, endDate).pipe(
          map((totals) =>
            RefObjActions.loadBookingAccountsTotalsSuccess({
              refObjectId,
              totals,
              startDate,
              endDate,
            }),
          ),
          catchError((error) => of(RefObjActions.loadBookingAccountsTotalsFail({ error }))),
        ),
      ),
    ),
  );

  public getBalanceSheestItemsTotalsByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadAccountCategories),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getAccountCategoriesAmounts(refObjectId, startDate, endDate).pipe(
          map((totals) =>
            RefObjActions.loadAccountCategoriesSuccess({
              refObjectId,
              totals,
              startDate,
              endDate,
            }),
          ),
          catchError((error) => of(RefObjActions.loadAccountCategoriesFail({ error }))),
        ),
      ),
    ),
  );

  public getGuvAccountsByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadGuvAccounts),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getGuvAmounts(refObjectId, startDate, endDate).pipe(
          map((totals) =>
            RefObjActions.loadGuvAccountsSuccess({
              refObjectId,
              totals,
              startDate,
              endDate,
            }),
          ),
          catchError((error) => of(RefObjActions.loadGuvAccountsFail({ error }))),
        ),
      ),
    ),
  );

  public getRefObjecstAmountsCalculation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadRefObjectAmountsCalculation),
      mergeMap(({ refObjectId, startDate, endDate, refObjectAmountTypes }) =>
        this.refObjectsApiService
          .getRefObjectsAmountsCalculation(endDate, startDate, refObjectAmountTypes, refObjectId)
          .pipe(
            map((result) => {
              return result?.refObjectsAmountsCalculation
                ? RefObjActions.LoadRefObjectsAmountsCalculationSuccess(
                    result as { refObjectsAmountsCalculation: RefObjectsAmountsCalculation[] },
                  )
                : RefObjActions.LoadRefObjectAmountsCalculationSuccess(
                    result as { refObjectAmountsCalculation: RefObjectsAmountsCalculation },
                  );
            }),
            catchError((error) => of(RefObjActions.LoadRefObjecstAmountsCalculationFail({ error }))),
          ),
      ),
    ),
  );

  public getRefObjectErningsAmountsCalculation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadRefObjectErningsAmountsCalculation),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getRefObjectErningsAmountsCalculation(refObjectId, startDate, endDate).pipe(
          map((refObjectEarningsCalculation) =>
            RefObjActions.loadRefObjectErningsAmountsCalculationSuccess({ refObjectEarningsCalculation }),
          ),
          catchError((error) => of(RefObjActions.loadRefObjectErningsAmountsCalculationFail({ error }))),
        ),
      ),
    ),
  );

  public getRefObjectAssetsAmountsCalculation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadRefObjectAssetsAmountsCalculation),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getRefObjectAssetsAmountsCalculation(refObjectId, startDate, endDate).pipe(
          map((refObjectAssetsAmountsCalculation: RefObjectAssetsCalculation) =>
            RefObjActions.loadRefObjectAssetsAmountsCalculationSuccess({ refObjectAssetsAmountsCalculation }),
          ),
          catchError((error) => of(RefObjActions.loadRefObjectAssetsAmountsCalculationFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: GeneralApiService,
    private refObjectsApiService: RefObjectsApiService,
    private translate: TranslateService,
  ) {}
}
