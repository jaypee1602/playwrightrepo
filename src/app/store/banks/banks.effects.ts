import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, mergeMap, concatMapTo, tap } from 'rxjs/operators';
import { NotificationService, LocalStoreService, UtilsService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { STORED_CALLBACK_UUID_KEY } from '@app/shared/constants/store.constants';
import { BankApiService } from '@app/shared/services/api';
import * as actions from './banks.actions';

@Injectable()
export class BanksEffects {
  loadBankData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadBankData),
      mergeMap(({ id }) =>
        this.bankApiService.getBankData(id).pipe(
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
        this.bankApiService.refreshBankConnections(id).pipe(
          map(() => actions.RefreshBankConnectionSuccess()),
          catchError((errorData) => {
            if (errorData && errorData.status === 418) {
              this.utilsService.handleTeapotError(errorData.error);
            }
            return of(
              actions.RefreshBankConnectionFail({
                error: errorData?.message || errorData,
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

  RefreshAllBanksConnections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.RefreshAllBanksConnections),
      mergeMap(() =>
        this.bankApiService.refreshAllBanksConnections().pipe(
          map((response) => {
            Object.values(response?.updateSuccessfulResponsesMap).forEach(
              (value: { message?: string; errors?: Error[] }) => {
                this.notificationService.open(value?.message);
              },
            );

            return actions.RefreshAllBanksConnectionsSuccess();
          }),
          catchError((errorData) => {
            if (errorData && errorData.status === 418) {
              this.utilsService.handleTeapotError(errorData.error);
            }
            return of(
              actions.RefreshAllBanksConnectionsFail({
                error: errorData && errorData.message ? errorData.message : errorData,
              }),
            );
          }),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private utilsService: UtilsService,
    private storeService: LocalStoreService,
    private bankApiService: BankApiService,
    private notificationService: NotificationService,
  ) {}
}
