import {createAction, props} from '@ngrx/store';

export const loadInformationUnits = createAction(
  '[UnifiedProcessView] fetch Info units ',
  props<{ min: number, max: number }>()
);

export const loadInformationUnitsSuccess = createAction(
  '[UnifiedProcessView] fetch Info units success ',
  props<{ infoUnitsIds: string[] }>()
);

export const selectInformationUnit = createAction(
  '[UnifiedProcessView] select infoUnit ',
  props<{ id: string }>()
);

export const selectNextInformationUnit = createAction(
  '[UnifiedProcessView] select next infoUnit ',
  props<{ order: -1 | 1 }>()
);

export const deleteInformationUnit = createAction(
  '[UnifiedProcessView] delete infoUnit '
);

export const deleteInformationUnitSuccess = createAction(
  '[UnifiedProcessView] delete infoUnit success',
  props<{ id: string }>()
);
