import { generateMockPaymentAccounts, PaymentAccount } from '@app/core/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { PaymentsReducer, initialState } from './payments.reducer';
import { PaymentsActions } from './payments.actions';

describe('Transactions Reducer', () => {
  const payments: PaymentAccount[] = generateMockPaymentAccounts();
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = PaymentsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Payments API] Load Payments', () => {
    it('should toggle isLoading in state', () => {
      const action = PaymentsActions.PaymentsLoad();
      const result = PaymentsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[Payments API] Loaded Payments Successfully', () => {
    it('should load payments to state', () => {
      const action = PaymentsActions.PaymentsLoadSuccess({ payments });
      const result = PaymentsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: payments.reduce(
          (entityMap, payment) => ({
            ...entityMap,
            [payment.id]: payment,
          }),
          {},
        ),
        ids: payments.map((item) => item.id),
        isLoading: false,
      });
    });
  });

  describe('[Payments API] Loaded Payments Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = PaymentsActions.PaymentsLoadFail({ error });
      const result = PaymentsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false,
      });
    });
  });
});
