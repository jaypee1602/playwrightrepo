import { Action, createReducer, on } from '@ngrx/store';
import {
  InformationUnitComment,
  JournalEntry,
  JournalEntrySourceType,
} from '@app/core/models';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  selectedMultipleInfoUnitIds: number[];
  isPreviewMode: boolean;
  journalEntries: JournalEntry[];
  isJournalEntriesLoading: boolean;
  isLoadingComments: boolean;
  isDeletingComment: boolean;
  isCreatingComment: boolean;
  commentsErrorMessage: any;
  comments: InformationUnitComment[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  selectedMultipleInfoUnitIds: [],
  isPreviewMode: false,
  journalEntries: null,
  isJournalEntriesLoading: false,
  isLoadingComments: false,
  isDeletingComment: false,
  isCreatingComment: false,
  commentsErrorMessage: null,
  comments: [],
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, { id }) => ({
    ...state,
    selectedInfoUnitId: id,
    selectedMultipleInfoUnitIds: [],
    journalEntries: null,
  })),
  on(actions.selectMultipleInformationUnits, (state, { id }) => ({
    ...state,
    journalEntries: null,
    selectedMultipleInfoUnitIds: [...state.selectedMultipleInfoUnitIds, id],
  })),
  on(actions.loadJournalEntries, (state) => ({
    ...state,
    isJournalEntriesLoading: true,
  })),
  on(actions.loadJournalEntriesSuccess, (state, { journalEntries }) => ({
    ...state,
    isJournalEntriesLoading: false,
    journalEntries: journalEntries.filter(
      (entry) => entry.sourceType === JournalEntrySourceType.UPV,
    ),
  })),
  on(actions.loadJournalEntriesFail, (state) => ({
    ...state,
    journalEntries: null,
    isJournalEntriesLoading: false,
  })),
  on(actions.clearJournalEntries, (state) => ({
    ...state,
    journalEntries: null,
    isJournalEntriesLoading: false,
  })),
  on(actions.deleteJournalEntry, (state, { entryId }) => ({
    ...state,
    journalEntries: state.journalEntries.filter(
      (entry) => entry.id !== entryId,
    ),
  })),
  on(actions.infoUnitCommentsLoad, (state) => ({
    ...state,
    commentsErrorMessage: null,
    isLoadingComments: true,
  })),
  on(actions.infoUnitCommentsLoadSuccess, (state, { comments }) => ({
    ...state,
    comments,
    isLoadingComments: false,
  })),
  on(actions.infoUnitCommentsLoadError, (state, { commentsErrorMessage }) => ({
    ...state,
    commentsErrorMessage,
    isLoadingComments: false,
  })),
  on(actions.infoUnitCommentAdd, (state) => ({
    ...state,
    commentsErrorMessage: null,
    isCreatingComment: true,
  })),
  on(actions.infoUnitCommentAddSuccess, (state, { comment }) => ({
    ...state,
    comments: [...state.comments, comment],
    isCreatingComment: false,
  })),
  on(actions.infoUnitCommentAddError, (state, { commentsErrorMessage }) => ({
    ...state,
    commentsErrorMessage,
    isCreatingComment: false,
  })),
  on(actions.infoUnitCommentDelete, (state) => ({
    ...state,
    commentsErrorMessage: null,
    isDeletingComment: true,
  })),
  on(actions.infoUnitCommentDeleteSuccess, (state, { commentId }) => ({
    ...state,
    comments: state.comments.filter((comment) => comment.id !== commentId),
    isDeletingComment: false,
  })),
  on(actions.infoUnitCommentDeleteError, (state, { commentsErrorMessage }) => ({
    ...state,
    commentsErrorMessage,
    isDeletingComment: false,
  })),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
