import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { PaymentsActions } from './payments.actions';

export interface PaymentsState extends EntityState<any> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<any> = createEntityAdapter<any>();
export const initialState: PaymentsState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(PaymentsActions.PaymentsLoad, (state) => ({ ...state, isLoading: true })),
  on(PaymentsActions.PaymentsLoadSuccess, (state, { payments }) =>
    adapter.upsertMany(payments, { ...state, isLoading: false }),
  ),
  on(PaymentsActions.PaymentsLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(PaymentsActions.UpdatePaymentSuccess, (state, { payment }) =>
    adapter.upsertOne(payment, { ...state }),
  ),
);

export function PaymentsReducer(state: PaymentsState, action: Action) {
  return reducer(state, action);
}

export const PaymentsSelectors = adapter.getSelectors();
