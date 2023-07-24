import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { PaymentInstance } from '@app/shared/models/payment.model';
import { Pageable } from '@app/shared/models';
import { PaymentInstanceActions } from './paymentInstance.actions';

export interface PaymentInstanceState extends EntityState<PaymentInstance> {
  isLoading: boolean;
  pagination: Pageable;
  groups: {
    dates: string[];
    pagination: Pageable[];
    loading: boolean[];
  };
}
export const adapter: EntityAdapter<PaymentInstance> = createEntityAdapter<PaymentInstance>();
export const initialState: PaymentInstanceState = adapter.getInitialState({
  isLoading: false,
  pagination: null,
  groups: {
    dates: undefined,
    pagination: [],
    loading: [],
  },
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
    PaymentInstanceActions.AddPaymentInstancesInListSuccess,
    (state, { paymentInstancesResponse, index }) => {
      const paginationArray = [...state.groups.pagination];
      paginationArray[index] = paymentInstancesResponse.pageable;
      return adapter.addMany(paymentInstancesResponse.paymentInstances, {
        ...state,
        isLoading: false,
        groups: {
          ...state.groups,
          pagination: paginationArray,
        },
      });
    },
  ),
  on(PaymentInstanceActions.PaymentInstancesAddNewDataSuccess, (state, { paymentInstancesResponse }) =>
    adapter.addMany(paymentInstancesResponse.paymentInstances, {
      ...state,
      isLoading: false,
      groups: {
        ...state.groups,
        pagination: [...state.groups.pagination, paymentInstancesResponse.pageable],
      },
    }),
  ),
  on(
    PaymentInstanceActions.PayPaymentInstanceSuccess,
    PaymentInstanceActions.UpdatePaymentInstanceSuccess,
    PaymentInstanceActions.NotPayPaymentInstanceSuccess,
    (state, { paymentInstance }) =>
      adapter.updateOne({ id: paymentInstance.id, changes: paymentInstance }, { ...state, isLoading: false }),
  ),
  on(PaymentInstanceActions.PaymentInstancesGroupDatesSuccess, (state, { dates }) => ({
    ...state,
    groups: {
      ...state.groups,
      dates,
    },
  })),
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
  on(PaymentInstanceActions.RemovePaymentInstances, (state, { paymentInstances }) => {
    return adapter.removeMany(
      paymentInstances.map((paymentInstance) => paymentInstance.id),
      { ...state, isLoading: false },
    );
  }),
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
  on(PaymentInstanceActions.RevokeApprovalPaymentInstanceSuccess, (state, { paymentInstances, i }) => ({
    ...state,
    groups: {
      ...state.groups,
      pagination: state.groups.pagination.map((group, index) =>
        index === i
          ? {
              ...group,
              totalElements: group.totalElements - paymentInstances.length,
            }
          : group,
      ),
    },
  })),

  on(PaymentInstanceActions.PayPaymentInstanceSuccess, (state, { i }) => ({
    ...state,
    groups: {
      ...state.groups,
      pagination: state.groups.pagination.map((group, index) =>
        index === i
          ? {
              ...group,
              totalElements: group.totalElements - 1,
            }
          : group,
      ),
    },
  })),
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
