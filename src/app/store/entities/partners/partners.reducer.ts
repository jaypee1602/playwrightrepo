import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Partner } from '@app/shared/models';
import { PartnersActions } from './partners.actions';

export interface PartnersState extends EntityState<Partner> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<Partner> = createEntityAdapter<Partner>();
export const initialState: PartnersState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(PartnersActions.PartnersLoad, (state) => ({ ...state, isLoading: true })),
  on(PartnersActions.PartnersLoadSuccess, (state, { partners }) =>
    adapter.upsertMany(partners, { ...state, isLoading: false }),
  ),
  on(PartnersActions.PartnersLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(PartnersActions.UpsertPartnerSuccess, (state, { partner }) => adapter.upsertOne(partner, { ...state })),
  on(PartnersActions.DeletePartnerSuccess, (state, { id }) => adapter.removeOne(id, { ...state })),
);

export function PartnersReducer(state: PartnersState, action: Action): PartnersState {
  return reducer(state, action);
}

export const PartnersSelectors = adapter.getSelectors();
