import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, tap, map, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services/api.service';
import {PaymentsActions} from './payments.actions';

@Injectable()
export class PaymentsEffects {

  payments: any[] = [
    {
      id: 1,
      name: 'Current Account',
      bankName: 'National Bank',
      accountNumber: '123456789',
      balance: '15,999.99',
      iban: 'DE89370400440532013000',
      default: false
    },
    {
      id: 2,
      name: 'Investment Account',
      bankName: 'National Bank',
      accountNumber: '987654321',
      balance: '9,999.99',
      iban: 'DE89370400440532013001',
      default: true
    },
    {
      id: 3,
      name: 'Petty Cash',
      bankName: 'Petty Cash',
      accountNumber: 'Petty Cash',
      balance: '1,999.99',
      iban: 'AT611904300234573201',
      default: false
    },
  ];

  loadPayments$ = createEffect(() => this.actions$.pipe(
    ofType(PaymentsActions.PaymentsLoad),
    switchMap(() => this.apiService.getPaymentAccounts()),
    map(payments => PaymentsActions.PaymentsLoadSuccess({payments})),
    catchError(error => of(PaymentsActions.PaymentsLoadFail({error})))
  ));

  // TODO: do we need updating payments?
  upsertPayment$ = createEffect(() => this.actions$.pipe(
    ofType(PaymentsActions.UpsertPayment),
    map(({payment}) => payment),
    map(payment => PaymentsActions.UpsertPaymentSuccess({payment})),
    catchError(error => of(PaymentsActions.UpsertPaymentFail({error})))
  ));

  upsertPayment2$ = createEffect(() => this.actions$.pipe(
    ofType(PaymentsActions.UpsertPaymentSuccess),
    map(({payment}) => payment),
    tap((payment) => {
      if (!payment.default) {
        return;
      }
      this.payments.map(item => {
        if (item.default) {
          item.default = false;
          return item;
        }
      });
    }),
  ), {dispatch: false});

  // TODO: do we need deleting payments?
  deletePayment$ = createEffect(() => this.actions$.pipe(
    ofType(PaymentsActions.DeletePayment),
    map(({id}) => PaymentsActions.DeletePaymentSuccess({id, successMessage: 'Payment removed successfully'})),
    catchError((error) => of(PaymentsActions.DeletePaymentFail({error: error.message})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
