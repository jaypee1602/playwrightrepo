import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Partner } from '@app/core/models';
import { PartnersActions } from './partners.actions';


export interface PartnersState extends EntityState<Partner> {};
export const adapter: EntityAdapter<Partner>  = createEntityAdapter<Partner>();
export const initialState: PartnersState = adapter.getInitialState();

const reducer = createReducer(
  initialState,
  on(PartnersActions.PartnersLoadSuccess, (state, { partners } ) =>
      adapter.upsertMany(partners, state)
  ),
);

export function PartnersReducer(state: PartnersState, action: Action) {
  return reducer(state, action);
}

export const PartnersSelectors = adapter.getSelectors();
