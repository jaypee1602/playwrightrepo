import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { PaymentInstance } from '@app/core/models/payment.model';
import { PaymentInstanceActions } from './paymentInstance.actions';
import { Pageable } from '@app/core/models';

export interface PaymentInstanceState extends EntityState<PaymentInstance> {
  isLoading: boolean;
  pagination: Pageable;
}
export const adapter: EntityAdapter<PaymentInstance> = createEntityAdapter<PaymentInstance>();
export const initialState: PaymentInstanceState = adapter.getInitialState({
  isLoading: false,
  pagination: null,
});

const reducer = createReducer(
  initialState,
  on(
    PaymentInstanceActions.PayPaymentInstance,
    PaymentInstanceActions.PaymentInstancesLoadPagination,
    PaymentInstanceActions.NotPayPaymentInstance,
    PaymentInstanceActions.UpdatePaymentInstance,
    PaymentInstanceActions.DeletePaymentInstance,
    PaymentInstanceActions.ApprovePaymentInstance,
    PaymentInstanceActions.ValidatePaymentInstance,
    PaymentInstanceActions.CreateRegularPaymentInstance,
    PaymentInstanceActions.RevokeValidatePaymentInstance,
    PaymentInstanceActions.RevokeApprovalPaymentInstance,
    PaymentInstanceActions.CreateScheduledPaymentInstance,
    PaymentInstanceActions.UpdateScheduledPaymentInstance,
    PaymentInstanceActions.PaymentInstancesLoadByInfoUnitId,
    PaymentInstanceActions.PaymentInstancesLoadByRefObjectId,
    (state) => ({
      ...state,
      isLoading: true,
    }),
  ),
  on(
    PaymentInstanceActions.PayPaymentInstanceFail,
    PaymentInstanceActions.PaymentInstancesLoadFail,
    PaymentInstanceActions.NotPayPaymentInstanceFail,
    PaymentInstanceActions.UpdatePaymentInstanceFail,
    PaymentInstanceActions.DeletePaymentInstanceFail,
    PaymentInstanceActions.DeleteScheduledPaymentInstancesFail,
    PaymentInstanceActions.ApprovePaymentInstanceFail,
    PaymentInstanceActions.ValidatePaymentInstanceFail,
    PaymentInstanceActions.CreateRegularPaymentInstanceFail,
    PaymentInstanceActions.RevokeValidatePaymentInstanceFail,
    PaymentInstanceActions.RevokeApprovalPaymentInstanceFail,
    PaymentInstanceActions.CreateScheduledPaymentInstanceFail,
    (state) => ({
      ...state,
      isLoading: false,
    }),
  ),
  on(PaymentInstanceActions.PaymentInstancesLoadSuccess, (state, { paymentInstances }) =>
    adapter.setAll(paymentInstances, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.PaymentInstancesLoadPaginationSuccess, (state, { paymentInstancesResponse }) =>
    adapter.setAll(paymentInstancesResponse.paymentInstances, {
      ...state,
      isLoading: false,
      pagination: paymentInstancesResponse.pageable,
    }),
  ),
  on(
    PaymentInstanceActions.PayPaymentInstanceSuccess,
    PaymentInstanceActions.UpdatePaymentInstanceSuccess,
    PaymentInstanceActions.NotPayPaymentInstanceSuccess,
    (state, { paymentInstance }) =>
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
    PaymentInstanceActions.RevokeApprovalPaymentInstanceSuccess,
    PaymentInstanceActions.UpdateScheduledPaymentInstanceSuccess,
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
