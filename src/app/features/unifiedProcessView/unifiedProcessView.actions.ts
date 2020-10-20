import {createAction, props} from '@ngrx/store';
import {InformationUnitComment} from '@app/core/models';

export const loadInformationUnits = createAction(
  '[UnifiedProcessView] fetch Info units'
);

export const loadInformationUnitsSuccess = createAction(
  '[UnifiedProcessView] fetch Info units success',
  props<{ infoUnitsIds: number[] }>()
);

export const selectInformationUnit = createAction(
  '[UnifiedProcessView] select infoUnit',
  props<{ id: number }>()
);

export const selectMultipleInformationUnits = createAction(
  '[UnifiedProcessView] select multiple infoUnits',
  props<{ id: number }>()
);

export const selectNextInformationUnit = createAction(
  '[UnifiedProcessView] select next infoUnit',
  props<{ order: -1 | 1 }>()
);

export const deleteInformationUnitSuccess = createAction(
  '[UnifiedProcessView] after infoUnit deleted',
  props<{ id: number }>()
);

export const loadJournalEntries = createAction(
  '[UnifiedProcessView] Fetch Journal Entries',
  props<{ infoUnitId: number }>()
);

export const loadJournalEntriesSuccess = createAction(
  '[UnifiedProcessView] Fetch Journal Entries Successfully',
  props<{ journalEntries: any[] }>()
);

export const loadJournalEntriesFail = createAction(
  '[UnifiedProcessView] Fetch Journal Entries Failed',
  props<{ error: any }>()
);

export const clearJournalEntries = createAction(
  '[UnifiedProcessView] Clear Journal Entries'
);

export const deleteJournalEntry = createAction(
  '[UnifiedProcessView] Delete Journal Entry',
  props<{ entryId: number, infoUnitId: number }>()
);

export const infoUnitCommentsLoad = createAction(
  '[InfoUnitComments API] Comments Load',
  props<{ infoUnitId: number }>()
);

export const infoUnitCommentsLoadSuccess = createAction(
  '[InfoUnitComments API] Comments Load Success',
  props<{ comments: InformationUnitComment[] }>()
);

export const infoUnitCommentsLoadError = createAction(
  '[InfoUnitComments API] Comments Load Error',
  props<{ commentsErrorMessage: string }>()
);

export const infoUnitCommentAdd = createAction(
  '[InfoUnitComments API] Comment Add',
  props<{ infoUnitId: number, commentText: string }>()
);

export const infoUnitCommentAddSuccess = createAction(
  '[InfoUnitComments API] Comment Add Success',
  props<{ comment: InformationUnitComment }>()
);

export const infoUnitCommentAddError = createAction(
  '[InfoUnitComments API] Comment Add Error',
  props<{ commentsErrorMessage: string }>()
);

export const infoUnitCommentDelete = createAction(
  '[InfoUnitComments API] Comment Delete',
  props<{ infoUnitId: number, commentId: number }>()
);

export const infoUnitCommentDeleteSuccess = createAction(
  '[InfoUnitComments API] Comment Delete Success',
  props<{ commentId: number }>()
);

export const infoUnitCommentDeleteError = createAction(
  '[InfoUnitComments API] Comment Delete Error',
  props<{ commentsErrorMessage: string }>()
);
