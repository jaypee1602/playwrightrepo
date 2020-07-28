import {createFeatureSelector, createSelector} from '@ngrx/store';
import {TaskManagerState} from './task-manager.reducer';

export const getTaskManagerState = createFeatureSelector<TaskManagerState>(
  'taskManager'
);

export const getInfoUnitsIsLoading = createSelector(
  getTaskManagerState,
  state => state.isLoadingInfoUnits
);

export const getInfoUnits = createSelector(
  getTaskManagerState,
  state => state.infoUnits
);
