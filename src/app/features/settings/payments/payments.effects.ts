import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY, of } from 'rxjs';
import { map, switchMap, catchError, takeUntil, mergeMap, concatMapTo, tap } from 'rxjs/operators';
import { ApiService, StoreService, UtilsService } from '@app/core/services';
import { EntityActions } from '@app/core/entities';
import { PaymentsActions } from '@app/core/entities/payments/payments.actions';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import * as actions from './payments.actions';

@Injectable()
export class PaymentsEffects {
  getDataOnRefObjectSelect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.SearchBanks),
      switchMap((payload) =>
        this.apiService.searchBanks(payload.searchText).pipe(
          map((data) => actions.SearchBanksSuccess({ banks: data })),
          catchError((error) =>
            of(
              actions.SearchBanksFail({
                error: error && error.error ? error.error.message : error,
              }),
            ),
          ),
          takeUntil(this.actions$.pipe(ofType(actions.ClearSearch))),
        ),
      ),
    ),
  );

  importBank$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportBank),
      mergeMap(({ bankId, refObjectId }) =>
        this.apiService.importBank(bankId).pipe(
          map((bankConnection) => actions.ImportBankSuccess({ bankConnection, refObjectId })),
          catchError((error) => {
            if (error && error.status === 418) {
              this.utilsService.handleTeapotError(error.error);
            }
            return of(actions.ImportBankFail({ error }));
          }),
        ),
      ),
    ),
  );

  assignBankToRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.ImportBankSuccess),
      mergeMap(({ bankConnection, refObjectId }) => {
        if (refObjectId) {
          return of(
            PaymentsActions.BatchPaymentsUpdate({
              payments: [
                {
                  aliasName: null,
                  refObjectId,
                  customOverdraftLimit: null,
                  id: bankConnection?.id,
                },
              ],
            }),
          );
        }
        return EMPTY;
      }),
    ),
  );

  loadBankData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadBankData),
      mergeMap(({ id }) =>
        this.apiService.getBankData(id).pipe(
          map(() => actions.LoadBankDataSuccess()),
          catchError((errorData) =>
            of(
              actions.LoadBankDataFail({
                error: errorData && errorData.message ? errorData.message : errorData,
              }),
            ),
          ),
        ),
      ),
      tap(() => this.storeService.removePersisted(STORED_CALLBACK_UUID_KEY)),
    ),
  );

  loadPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadBankDataSuccess),
      concatMapTo([
        EntityActions.PaymentsActions.PaymentsLoad(),
        EntityActions.RefObjActions.getAllSpecificAccounts(),
      ]),
    ),
  );

  RefreshBankConnection$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.RefreshBankConnection),
      mergeMap(({ id }) =>
        this.apiService.refreshBankConnections(id).pipe(
          map(() => actions.RefreshBankConnectionSuccess()),
          catchError((errorData) => {
            if (errorData && errorData.status === 418) {
              this.utilsService.handleTeapotError(errorData.error);
            }
            return of(
              actions.RefreshBankConnectionFail({
                error: errorData && errorData.message ? errorData.message : errorData,
              }),
            );
          }),
        ),
      ),
    ),
  );

  RefreshBankConnectionSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.RefreshBankConnectionSuccess),
      map(() => EntityActions.PaymentsActions.PaymentsLoad()),
    ),
  );

  BatchPaymentsUpdateSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.PaymentsActions.BatchPaymentsUpdateSuccess),
      map(() => EntityActions.RefObjActions.RefObjLoad()),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private utilsService: UtilsService,
    private storeService: StoreService,
  ) {}
}
