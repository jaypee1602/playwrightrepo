import {PaymentsReducer, initialState} from './payments.reducer';
import {PaymentsActions} from './payments.actions';
import {generateMockPaymentAccounts, generateMockPaymentAccount, PaymentAccount} from '@app/core/models';

describe('Transactions Reducer', () => {

  const payments: PaymentAccount[] = generateMockPaymentAccounts();
  const payment: PaymentAccount = generateMockPaymentAccount();
  const updatedPayment: PaymentAccount = {
    ...payment,
    name: 'name'
  };
  const id = payment.id;
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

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
        isLoading: true
      });
    });
  });

  describe('[Payments API] Loaded Payments Successfully', () => {
    it('should load payments to state', () => {
      const action = PaymentsActions.PaymentsLoadSuccess({payments});
      const result = PaymentsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: payments.reduce(
          (entityMap, payment) => ({
            ...entityMap,
            [payment.id]: payment
          }),
          {}
        ),
        ids: payments.map(item => item.id),
        isLoading: false
      });
    });
  });

  describe('[Payments API] Loaded Payments Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = PaymentsActions.PaymentsLoadFail({error});
      const result = PaymentsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false
      });
    });
  });

  describe('[Payments API] Create/Update Payment Successfully', () => {
    it('should update payment in state', () => {
      const action = PaymentsActions.UpsertPaymentSuccess({payment: updatedPayment});

      const state = PaymentsReducer(initialState, PaymentsActions.UpsertPaymentSuccess({payment}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [payment.id]: payment
        },
        ids: [payment.id]
      });

      const result = PaymentsReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedPayment.id]: updatedPayment
        },
        ids: [...state.ids]
      });
    });
  });

  describe('[Payments API] Deleted Successfully', () => {
    it('should remove payment from state', () => {
      const action = PaymentsActions.DeletePaymentSuccess({id, successMessage: 'Payment removed successfully'});

      const state = PaymentsReducer(initialState, PaymentsActions.UpsertPaymentSuccess({payment}));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [payment.id]: payment
        },
        ids: [payment.id]
      });

      const result = PaymentsReducer(state, action);
      expect(result).toEqual({
        ...initialState,
        entities: {},
        ids: []
      });
    });
  });
});
