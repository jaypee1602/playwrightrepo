import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable} from 'rxjs';
import {PaymentsEffects} from '@app/core/entities/payments/payments.effects';
import {ApiService} from '@app/core/services';
import {
  PaymentsLoad,
  PaymentsLoadSuccess,
  PaymentsLoadFail
} from './payments.actions';
import {PaymentAccount, generateMockPaymentAccounts} from '@app/core/models/paymentAccount.model';
import {TranslateModule} from '@ngx-translate/core';


describe('PaymentsEffects', () => {
  let apiService: ApiService;
  let effects: PaymentsEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PaymentsEffects,
        {
          provide: ApiService,
          useValue: {
            getPaymentAccounts: jest.fn()
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [
        TranslateModule.forRoot()
      ]
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(PaymentsEffects);
  });

  describe('loadPayments', () => {
    it('should return an PaymentsLoadSuccess action, with payments, on success', () => {
      const payments: PaymentAccount[] = generateMockPaymentAccounts();
      const action = PaymentsLoad();
      const outcome = PaymentsLoadSuccess({payments});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: payments});
      const expected = cold('--b', {b: outcome});
      apiService.getPaymentAccounts = jest.fn(() => response);

      expect(effects.loadPayments$).toBeObservable(expected);
    });

    it('should return an PaymentsLoadFail action, with an error, on failure', () => {
      const action = PaymentsLoad();
      const outcome = PaymentsLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getPaymentAccounts = jest.fn(() => response);

      expect(effects.loadPayments$).toBeObservable(expected);
    });
  });
});
