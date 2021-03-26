import { createFeatureSelector, createSelector } from '@ngrx/store';
import { getInfoUnitsEntities } from '@app/core/entities';
import { UnifiedProcessViewState } from './unifiedProcessView.reducer';

export const getUnifiedProcessViewState = createFeatureSelector<UnifiedProcessViewState>(
  'unifiedProcessView',
);

export const getSelectedInformationUnitId = createSelector(
  getUnifiedProcessViewState,
  (state) => state.selectedInfoUnitId,
);

export const getSelectedInformationUnit = createSelector(
  getSelectedInformationUnitId,
  getInfoUnitsEntities,
  (selectedId, entities) => entities[selectedId],
);

const getSelectedMultipleInformationUnitIds = createSelector(
  getUnifiedProcessViewState,
  (state) => state.selectedMultipleInfoUnitIds,
);

export const getSelectedMultipleInformationUnits = createSelector(
  getSelectedMultipleInformationUnitIds,
  getInfoUnitsEntities,
  (selectedIds, entities) => {
    const result = [];
    selectedIds.forEach((selectedId) => {
      if (entities[selectedId]) {
        result.push(entities[selectedId]);
      }
    });
    return result;
  },
);

export const getJournalEntries = createSelector(
  getUnifiedProcessViewState,
  (state) => state.journalEntries,
);

export const getIsJournalEntriesLoading = createSelector(
  getUnifiedProcessViewState,
  (state) => state.isJournalEntriesLoading,
);

export const getIsLoadingComments = createSelector(
  getUnifiedProcessViewState,
  (state) => state.isLoadingComments,
);

export const getIsCreatingComment = createSelector(
  getUnifiedProcessViewState,
  (state) => state.isCreatingComment,
);

export const getIsDeletingComment = createSelector(
  getUnifiedProcessViewState,
  (state) => state.isDeletingComment,
);

export const getIsBusy = createSelector(
  [getIsLoadingComments, getIsCreatingComment, getIsDeletingComment],
  (isLoading, isCreating, isDeleting) => isLoading || isCreating || isDeleting,
);

export const getComments = createSelector(
  getUnifiedProcessViewState,
  (state) => state.comments,
);

export const getCommentsErrorMessage = createSelector(
  getUnifiedProcessViewState,
  (state) => state.commentsErrorMessage,
);
