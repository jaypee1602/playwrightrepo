import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { PaymentInstance } from '@app/core/models/payment.model';
import { PaymentInstanceActions } from './paymentInstance.actions';

export interface PaymentInstanceState extends EntityState<PaymentInstance> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<PaymentInstance> = createEntityAdapter<PaymentInstance>();
export const initialState: PaymentInstanceState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(
    PaymentInstanceActions.UpdatePaymentInstance,
    PaymentInstanceActions.DeletePaymentInstance,
    PaymentInstanceActions.ApprovePaymentInstance,
    PaymentInstanceActions.ValidatePaymentInstance,
    PaymentInstanceActions.CreateRegularPaymentInstance,
    PaymentInstanceActions.RevokeValidatePaymentInstance,
    PaymentInstanceActions.CreateScheduledPaymentInstance,
    PaymentInstanceActions.PaymentInstancesLoadByInfoUnitId,
    PaymentInstanceActions.PaymentInstancesLoadByRefObjectId,
    (state) => ({
      ...state,
      isLoading: true,
    }),
  ),
  on(
    PaymentInstanceActions.PaymentInstancesLoadFail,
    PaymentInstanceActions.UpdatePaymentInstanceFail,
    PaymentInstanceActions.DeletePaymentInstanceFail,
    PaymentInstanceActions.ApprovePaymentInstanceFail,
    PaymentInstanceActions.ValidatePaymentInstanceFail,
    PaymentInstanceActions.CreateRegularPaymentInstanceFail,
    PaymentInstanceActions.RevokeValidatePaymentInstanceFail,
    (state) => ({
      ...state,
      isLoading: false,
    }),
  ),
  on(PaymentInstanceActions.PaymentInstancesLoadSuccess, (state, { paymentInstances }) =>
    adapter.setAll(paymentInstances, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.UpdatePaymentInstanceSuccess, (state, { paymentInstance }) =>
    adapter.updateOne({ id: paymentInstance.id, changes: paymentInstance }, { ...state, isLoading: false }),
  ),
  on(
    PaymentInstanceActions.DeletePaymentInstanceJournalEntrySuccess,
    (state, { paymentInstance, paymentInstanceId }) => {
      if (paymentInstance) {
        return adapter.updateOne(
          { id: paymentInstance.id, changes: paymentInstance },
          { ...state, isLoading: false },
        );
      }
      return adapter.removeOne(paymentInstanceId, { ...state, isLoading: false });
    },
  ),
  on(
    PaymentInstanceActions.CreateScheduledPaymentInstanceSuccess,
    (state, { paymentInstances: paymentInstance }) =>
      adapter.addMany(paymentInstance, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.CreateRegularPaymentInstanceSuccess, (state, { paymentInstance }) =>
    adapter.addOne(paymentInstance, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.DeletePaymentInstanceSuccess, (state, { paymentInstanceId }) =>
    adapter.removeMany(paymentInstanceId, { ...state, isLoading: false }),
  ),
  on(
    PaymentInstanceActions.ApprovePaymentInstanceSuccess,
    PaymentInstanceActions.ValidatePaymentInstanceSuccess,
    PaymentInstanceActions.RevokeValidatePaymentInstanceSuccess,
    (state, { paymentInstances: paymentInstance }) =>
      adapter.upsertMany(paymentInstance, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.PaymentInstancesClearState, () => ({
    ...initialState,
  })),
);

export function PaymentInstanceReducer(state: PaymentInstanceState, action: Action): PaymentInstanceState {
  return reducer(state, action);
}

export const PaymentInstanceSelectors = adapter.getSelectors();
