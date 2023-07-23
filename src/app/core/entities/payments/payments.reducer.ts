import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { BankAccount } from '@app/shared/models';
import { PaymentsActions } from './payments.actions';

export interface PaymentsState extends EntityState<BankAccount> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<BankAccount> = createEntityAdapter<BankAccount>();
export const initialState: PaymentsState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(PaymentsActions.PaymentsLoad, PaymentsActions.BatchPaymentsUpdate, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(PaymentsActions.PaymentsLoadSuccess, PaymentsActions.BatchPaymentsUpdateSuccess, (state, { payments }) =>
    adapter.upsertMany(payments, { ...state, isLoading: false }),
  ),
  on(PaymentsActions.PaymentsLoadFail, PaymentsActions.BatchPaymentsUpdateFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(PaymentsActions.UpdatePaymentSuccess, (state, { payment }) => adapter.upsertOne(payment, { ...state })),
);

export function PaymentsReducer(state: PaymentsState, action: Action): PaymentsState {
  return reducer(state, action);
}

export const PaymentsSelectors = adapter.getSelectors();
