import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {InformationUnit} from '@app/core/models';
import {InfoUnitsActions} from './infoUnits.actions';


export interface InfoUnitsState extends EntityState<InformationUnit> {
};
export const adapter: EntityAdapter<InformationUnit> = createEntityAdapter<InformationUnit>();
export const initialState: InfoUnitsState = adapter.getInitialState();

const reducer = createReducer(
  initialState,
  on(InfoUnitsActions.InfoUnitsLoadSuccess, (state, {infoUnits}) =>
    adapter.upsertMany(infoUnits, state)
  ),
  on(InfoUnitsActions.InfoUnitsDeleteSuccess, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
  on(InfoUnitsActions.InfoUnitsUpdateSuccess, (state, {infoUnit}) =>
    adapter.upsertOne(infoUnit, state)
  ),
);

export function InfoUnitsReducer(state: InfoUnitsState, action: Action) {
  return reducer(state, action);
}

export const InfoUnitsSelectors = adapter.getSelectors();
