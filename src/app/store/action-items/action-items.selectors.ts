import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ActionItemsState } from './action-items.reducer';

export const selectActionItemsState = createFeatureSelector<ActionItemsState>('actionItems');

export const selectActionItems = createSelector(selectActionItemsState, (authState) => authState.actionItems);

export const selectActionItemsLoadingState = createSelector(
  selectActionItemsState,
  (authState) => authState.isLoading,
);
