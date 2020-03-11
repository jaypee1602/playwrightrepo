import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {Partner} from '@app/core/models';
import {CreditorsActions} from './creditors.actions';


export interface CreditorsState extends EntityState<Partner> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<Partner> = createEntityAdapter<Partner>();
export const initialState: CreditorsState = adapter.getInitialState({
  isLoading: false
});

const reducer = createReducer(
  initialState,
  on(CreditorsActions.CreditorsLoad, state => ({...state, isLoading: true})),
  on(CreditorsActions.CreditorsLoadSuccess, (state, {partners}) =>
    adapter.upsertMany(partners, {...state, isLoading: false})
  ),
  on(CreditorsActions.CreditorsLoadFail, state => ({...state, isLoading: false})),
  on(CreditorsActions.UpsertCreditorSuccess, (state, {partner}) =>
    adapter.upsertOne(partner, {...state})
  ),
  on(CreditorsActions.DeleteCreditorSuccess, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
);

export function CreditorsReducer(state: CreditorsState, action: Action) {
  return reducer(state, action);
}

export const CreditorsSelectors = adapter.getSelectors();
