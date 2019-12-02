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
  on(InfoUnitsActions.InfoUnitsLoad, (state, {infoUnits}) =>
    adapter.upsertMany(infoUnits, state)
  ),
  on(InfoUnitsActions.InfoUnitDelete, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
  on(InfoUnitsActions.InfoUnitStatusBumped, (state, {infoUnit}) =>
    adapter.removeOne(infoUnit.id, state)
  ),
  on(InfoUnitsActions.InfoUnitUpdate, (state, {infoUnit}) =>
    adapter.upsertOne(infoUnit, state)
  ),
);

export function InfoUnitsReducer(state: InfoUnitsState, action: Action) {
  return reducer(state, action);
}

export const InfoUnitsSelectors = adapter.getSelectors();
