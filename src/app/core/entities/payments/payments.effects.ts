import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RefObjActions } from '@app/core/entities/refObjects';
import { BankAccount } from '@app/core/models';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import { PaymentsActions } from './payments.actions';

@Injectable()
export class PaymentsEffects {
  loadPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PaymentsActions.PaymentsLoad),
      switchMap(() => this.bankAccountsApiService.getPaymentAccounts()),
      map((payments) => PaymentsActions.PaymentsLoadSuccess({ payments })),
      catchError((error) => of(PaymentsActions.PaymentsLoadFail({ error }))),
    ),
  );

  updatePayment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PaymentsActions.UpdatePayment),
      switchMap(({ id, aliasName, refObjectId, customOverdraftLimit }) =>
        this.bankAccountsApiService
          .updatePaymentAccount(id, aliasName, refObjectId, customOverdraftLimit)
          .pipe(
            map((payment) => PaymentsActions.UpdatePaymentSuccess({ payment })),
            catchError((error) => of(PaymentsActions.UpdatePaymentFail({ error }))),
          ),
      ),
    ),
  );

  appLoadCommonBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PaymentsActions.UpdatePaymentSuccess),
      map(() => RefObjActions.RefObjLoad()),
    ),
  );

  batchPaymentsUpdate$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PaymentsActions.BatchPaymentsUpdate),
      switchMap(({ payments }) =>
        this.bankAccountsApiService.updateBatchPaymentAccounts(payments).pipe(
          map((updatedPayments: BankAccount[]) => {
            return PaymentsActions.BatchPaymentsUpdateSuccess({ payments: updatedPayments });
          }),
          catchError((error) => of(PaymentsActions.BatchPaymentsUpdateFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private bankAccountsApiService: BankAccountsApiService) {}
}
