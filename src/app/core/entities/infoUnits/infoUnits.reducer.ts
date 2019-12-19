import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {InformationUnit} from '@app/core/models';
import {InfoUnitsActions} from './infoUnits.actions';


export interface InfoUnitsState extends EntityState<InformationUnit> {
  isBumped: boolean;
}
export const adapter: EntityAdapter<InformationUnit> = createEntityAdapter<InformationUnit>();
export const initialState: InfoUnitsState = adapter.getInitialState({
  isBumped: false
});

const reducer = createReducer(
  initialState,
  on(InfoUnitsActions.InfoUnitsLoad, (state, {infoUnits}) =>
    adapter.upsertMany(infoUnits, state)
  ),
  on(InfoUnitsActions.InfoUnitDelete, (state, {id}) =>
    adapter.removeOne(id, {...state, isBumped: false})
  ),
  on(InfoUnitsActions.InfoUnitStatusBumped, (state, {infoUnit}) =>
    adapter.removeOne(infoUnit.id, {...state, isBumped: true})
  ),
  on(InfoUnitsActions.InfoUnitUpdate, (state, {infoUnit}) =>
    adapter.upsertOne(infoUnit, {...state, isBumped: false})
  ),
);

export function InfoUnitsReducer(state: InfoUnitsState, action: Action) {
  return reducer(state, action);
}

export const InfoUnitsSelectors = adapter.getSelectors();
