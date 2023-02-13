import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, concatMap, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { RefObjectsApiService } from '@app/core/services';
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

  createRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.CreateRefObject),
      mergeMap(({ refObject }) => this.refObjectsApiService.createRefObject(refObject)),
      map((refObject) => RefObjActions.CreateRefObjectSuccess({ refObject })),
      catchError((error) => of(RefObjActions.CreateRefObjectFail({ error }))),
    ),
  );

  deleteRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.DeleteRefObject),
      switchMap(({ id }) =>
        this.refObjectsApiService.deleteRefObject(id).pipe(
          map(() =>
            RefObjActions.DeleteRefObjectSuccess({
              id,
              successMessage: 'Reference Object removed successfully',
            }),
          ),
          catchError((error) => of(RefObjActions.DeleteRefObjectFail({ error }))),
        ),
      ),
    ),
  );

  updateRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.UpdateRefObject),
      mergeMap(({ refObject }) => this.refObjectsApiService.updateRefObject(refObject)),
      map((refObject) => RefObjActions.UpdateRefObjectSuccess({ refObject })),
      catchError((error) => of(RefObjActions.UpdateRefObjectFail({ error }))),
    ),
  );

  loadRefObjectAfterAction$ = createEffect(() =>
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

  initLoadCommonBookingAccounts$ = createEffect(() =>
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

  loadCommonBookingAccounts$ = createEffect(() =>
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

  getBookingAccountsByRefObjectId$ = createEffect(() =>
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

  getBookingAccountsTotalsByRefObjectId$ = createEffect(() =>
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

  getBalanceSheestItemsTotalsByRefObjectId$ = createEffect(() =>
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

  getGuvAccountsByRefObjectId$ = createEffect(() =>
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

  getRefObjecstAmountsCalculation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadRefObjectAmountsCalculation),
      mergeMap(({ refObjectId, startDate, endDate, refObjectAmountTypes }) =>
        this.refObjectsApiService
          .getRefObjecstAmountsCalculation(endDate, startDate, refObjectAmountTypes, refObjectId)
          .pipe(
            map((result) => {
              return result?.refObjectsAmountsCalculation
                ? RefObjActions.LoadRefObjectsAmountsCalculationSuccess(result)
                : RefObjActions.LoadRefObjectAmountsCalculationSuccess(result);
            }),
            catchError((error) => of(RefObjActions.LoadRefObjecstAmountsCalculationFail({ error }))),
          ),
      ),
    ),
  );

  getRefObjectErningsAmountsCalculation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.loadRefObjectErningsAmountsCalculation),
      mergeMap(({ refObjectId, startDate, endDate }) =>
        this.refObjectsApiService.getRefObjectErningsAmountsCalculation(refObjectId, startDate, endDate).pipe(
          map((result) => RefObjActions.loadRefObjectErningsAmountsCalculationSuccess(result)),
          catchError((error) => of(RefObjActions.loadRefObjectErningsAmountsCalculationFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private refObjectsApiService: RefObjectsApiService,
  ) {}
}
