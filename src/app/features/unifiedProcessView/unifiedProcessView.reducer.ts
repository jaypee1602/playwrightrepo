import { Action, createReducer, on } from '@ngrx/store';
import { InformationUnitComment } from '@app/shared/models';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  selectedMultipleInfoUnitIds: number[];
  isPreviewMode: boolean;
  isLoadingComments: boolean;
  isDeletingComment: boolean;
  isCreatingComment: boolean;
  errorMessage: Error | string;
  comments: InformationUnitComment[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  selectedMultipleInfoUnitIds: [],
  isPreviewMode: false,
  isLoadingComments: false,
  isDeletingComment: false,
  isCreatingComment: false,
  errorMessage: null,
  comments: [],
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, { id }) => ({
    ...state,
    selectedInfoUnitId: id,
    selectedMultipleInfoUnitIds: [],
  })),
  on(actions.selectMultipleInformationUnits, (state, { id }) => ({
    ...state,
    selectedMultipleInfoUnitIds: [...state.selectedMultipleInfoUnitIds, id],
  })),
  on(actions.infoUnitCommentsLoad, (state) => ({
    ...state,
    errorMessage: null,
    isLoadingComments: true,
  })),
  on(actions.infoUnitCommentsLoadSuccess, (state, { comments }) => ({
    ...state,
    comments,
    isLoadingComments: false,
  })),
  on(actions.infoUnitCommentsLoadError, (state, { errorMessage }) => ({
    ...state,
    errorMessage,
    isLoadingComments: false,
  })),
  on(actions.infoUnitCommentAdd, (state) => ({
    ...state,
    errorMessage: null,
    isCreatingComment: true,
  })),
  on(actions.infoUnitCommentAddSuccess, (state, { comment }) => ({
    ...state,
    comments: [...state.comments, comment],
    isCreatingComment: false,
  })),
  on(actions.infoUnitCommentAddError, (state, { errorMessage }) => ({
    ...state,
    errorMessage,
    isCreatingComment: false,
  })),
  on(actions.infoUnitCommentDelete, (state) => ({
    ...state,
    errorMessage: null,
    isDeletingComment: true,
  })),
  on(actions.infoUnitCommentDeleteSuccess, (state, { commentId }) => ({
    ...state,
    comments: state.comments.filter((comment) => comment.id !== commentId),
    isDeletingComment: false,
  })),
  on(actions.infoUnitCommentDeleteError, (state, { errorMessage }) => ({
    ...state,
    errorMessage,
    isDeletingComment: false,
  })),
);

export function reducer(state: UnifiedProcessViewState, action: Action): UnifiedProcessViewState {
  return unifiedProcessViewReducer(state, action);
}
