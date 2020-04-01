import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {Partner} from '@app/core/models';
import {DebtorsActions} from './debtors.actions';


export interface DebtorsState extends EntityState<Partner> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<Partner> = createEntityAdapter<Partner>();
export const initialState: DebtorsState = adapter.getInitialState({
  isLoading: false
});

const reducer = createReducer(
  initialState,
  on(DebtorsActions.DebtorsLoad, state => ({...state, isLoading: true})),
  on(DebtorsActions.DebtorsLoadSuccess, (state, {partners}) =>
    adapter.upsertMany(partners, {...state, isLoading: false})
  ),
  on(DebtorsActions.DebtorsLoadFail, state => ({...state, isLoading: false})),
  on(DebtorsActions.UpsertDebtorSuccess, (state, {partner}) =>
    adapter.upsertOne(partner, {...state})
  ),
  on(DebtorsActions.DeleteDebtorSuccess, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
);

export function DebtorsReducer(state: DebtorsState, action: Action) {
  return reducer(state, action);
}

export const DebtorsSelectors = adapter.getSelectors();
