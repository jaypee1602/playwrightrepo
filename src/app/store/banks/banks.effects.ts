import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, mergeMap, concatMap } from 'rxjs/operators';
import { NotificationService, LocalStoreService, UtilsService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { BankApiService } from '@app/shared/services/api';
import * as actions from './banks.actions';

@Injectable()
export class BanksEffects {
  loadPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadBankDataSuccess),
      concatMap(() => [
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
          map((result) => {
            this.notificationService.open(result.message);
            return actions.RefreshBankConnectionSuccess();
          }),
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
                error: errorData?.message ? errorData.message : errorData,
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
