import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, mergeMap, concatMapTo, tap } from 'rxjs/operators';
import { NotificationService, StoreService, UtilsService } from '@app/core/services';
import { EntityActions } from '@app/core/entities';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import * as actions from './payments.actions';
import { BankService } from './services/bank/bank.service';

@Injectable()
export class PaymentsEffects {
  loadBankData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadBankData),
      mergeMap(({ id }) =>
        this.bankService.getBankData(id).pipe(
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
        this.bankService.refreshBankConnections(id).pipe(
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

  RefreshAllBanksConnections$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.RefreshAllBanksConnections),
      mergeMap(() =>
        this.bankService.refreshAllBanksConnections().pipe(
          map((response) => {
            Object.values(response?.updateSuccessfulResponsesMap).forEach(
              (value: { message?: string; errors?: any[] }) => {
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
    private storeService: StoreService,
    private bankService: BankService,
    private notificationService: NotificationService,
  ) {}
}
