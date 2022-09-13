import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { PaymentsEffects } from '@app/core/entities/payments/payments.effects';
import { generateMockPaymentAccounts, BankAccount } from '@app/core/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import { PaymentsLoad, PaymentsLoadSuccess, PaymentsLoadFail } from './payments.actions';

describe('PaymentsEffects', () => {
  let bankAccountsApiService: BankAccountsApiService;
  let effects: PaymentsEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PaymentsEffects,
        {
          provide: BankAccountsApiService,
          useValue: {
            getPaymentAccounts: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    bankAccountsApiService = TestBed.inject(BankAccountsApiService);
    effects = TestBed.inject(PaymentsEffects);
  });

  describe('loadPayments', () => {
    it('should return an PaymentsLoadSuccess action, with payments, on success', () => {
      const payments: BankAccount[] = generateMockPaymentAccounts();
      const action = PaymentsLoad();
      const outcome = PaymentsLoadSuccess({ payments });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: payments });
      const expected = cold('--b', { b: outcome });
      bankAccountsApiService.getPaymentAccounts = jest.fn(() => response);

      expect(effects.loadPayments$).toBeObservable(expected);
    });

    it('should return an PaymentsLoadFail action, with an error, on failure', () => {
      const action = PaymentsLoad();
      const outcome = PaymentsLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      bankAccountsApiService.getPaymentAccounts = jest.fn(() => response);

      expect(effects.loadPayments$).toBeObservable(expected);
    });
  });
});
