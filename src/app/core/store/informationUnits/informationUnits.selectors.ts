import { createFeatureSelector, createSelector } from '@ngrx/store';
import { InformationUnitsState } from './informationUnits.reducer';

export const selectInformationUnitsState = createFeatureSelector<InformationUnitsState>(
  'informationUnits'
);

export const selectAllInformationUnits = createSelector(
  selectInformationUnitsState,
  InformationUnitsState => InformationUnitsState.informationUnits
);
