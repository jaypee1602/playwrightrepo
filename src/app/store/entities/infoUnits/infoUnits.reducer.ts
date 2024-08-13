import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { InformationUnit, Paging } from '@app/shared/models';
import { InfoUnitsActions } from './infoUnits.actions';

export interface InfoUnitsState extends EntityState<InformationUnit> {
  isLoading: boolean;
  isBumped: boolean;
  isInfoUnitUpdating: boolean;
  pagination: Paging;
  selectedInfoUnit: InformationUnit;
}
export const adapter: EntityAdapter<InformationUnit> = createEntityAdapter<InformationUnit>();
export const initialState: InfoUnitsState = adapter.getInitialState({
  isLoading: false,
  isBumped: false,
  isInfoUnitUpdating: false,
  pagination: null,
  selectedInfoUnit: null,
});

const reducer = createReducer(
  initialState,
  on(InfoUnitsActions.loadInfoUnits, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(InfoUnitsActions.loadInfoUnitsSuccess, (state, { infoUnits }) =>
    adapter.setAll(infoUnits.informationUnits, {
      ...state,
      isLoading: false,
      pagination: infoUnits.pageable,
    }),
  ),
  on(InfoUnitsActions.loadInfoUnitsFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(InfoUnitsActions.InfoUnitDelete, (state, { id }) =>
    adapter.removeOne(id, { ...state, isBumped: false }),
  ),
  on(InfoUnitsActions.InfoUnitStatusBumped, (state, { infoUnit }) =>
    adapter.removeOne(infoUnit.id, { ...state, isBumped: true }),
  ),
  on(InfoUnitsActions.InfoUnitUpdate, (state) => ({
    ...state,
    isInfoUnitUpdating: true,
  })),
  on(InfoUnitsActions.loadInfoUnitByIdSuccess, (state, { infoUnit }) => {
    console.log(444444, 'loadInfoUnitByIdSuccess', infoUnit);

    return adapter.upsertOne(infoUnit, {
      ...state,
      isInfoUnitUpdating: false,
      selectedInfoUnit: infoUnit,
    });
  }),
  on(InfoUnitsActions.InfoUnitUpdateSuccess, (state, { infoUnit, hideUPVUpdate }) => {
    console.log(444444, 'InfoUnitUpdateSuccess', infoUnit, hideUPVUpdate);

    if (hideUPVUpdate) {
      return adapter.upsertOne(infoUnit, {
        ...state,
        isInfoUnitUpdating: false,
      });
    }

    return adapter.upsertOne(infoUnit, {
      ...state,
      isInfoUnitUpdating: false,
      selectedInfoUnit: infoUnit,
    });
  }),
  on(InfoUnitsActions.loadSelectedInfoUnitSuccess, (state, { infoUnit }) => {
    console.log(444444, 'loadSelectedInfoUnitSuccess', infoUnit);

    return adapter.updateOne(infoUnit, {
      ...state,
      selectedInfoUnit: infoUnit,
      isInfoUnitUpdating: false,
    });
  }),
  on(InfoUnitsActions.InfoUnitUnSelect, (state) => {
    console.log(444444, 'InfoUnitUnSelect', state);

    return {
      ...state,
      selectedInfoUnit: null,
      isInfoUnitUpdating: false,
    };
  }),

  on(InfoUnitsActions.InfoUnitUpdateFail, (state) => ({
    ...state,
    isInfoUnitUpdating: false,
  })),
  on(InfoUnitsActions.InfoUnitsClearState, () => ({
    ...initialState,
  })),
);

export function InfoUnitsReducer(state: InfoUnitsState, action: Action): InfoUnitsState {
  return reducer(state, action);
}

export const InfoUnitsSelectors = adapter.getSelectors();
