import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './info-unit-comment.actions';
import { InformationUnitComment } from '@app/core/models';

export interface InfoUnitCommentsState {
  isLoading: boolean;
  isDeleting: boolean;
  isCreating: boolean;
  errorMessage: any;
  comments: InformationUnitComment[];
}

export const initialState: InfoUnitCommentsState = {
  isLoading: false,
  isDeleting: false,
  isCreating: false,
  errorMessage: null,
  comments: [],
};


const infoUnitCommentReducer = createReducer(
  initialState,
  on(actions.infoUnitCommentsLoad, (state) => ({ ...state, errorMessage: null, isLoading: true })),
  on(actions.infoUnitCommentsLoadSuccess, (state, { comments }) => ({
    ...state,
    comments,
    isLoading: false
  })),
  on(actions.infoUnitCommentsLoadError, (state, { errorMessage }) => ({ ...state, errorMessage, isLoading: false })),
  on(actions.infoUnitCommentDelete, (state) => ({ ...state, errorMessage: null, isDeleting: true })),
  on(actions.infoUnitCommentDeleteSuccess, (state, { commentId }) => ({
    ...state,
    comments: state.comments.filter(comment => comment.id !== commentId),
    isDeleting: false
  })),
  on(actions.infoUnitCommentDeleteError, (state, { errorMessage }) => ({ ...state, errorMessage, isDeleting: false })),
  on(actions.infoUnitCommentAdd, (state) => ({ ...state, errorMessage: null, isCreating: true })),
  on(actions.infoUnitCommentAddSuccess, (state, { comment }) => ({
    ...state,
    comments: [...state.comments, comment],
    isCreating: false
  })),
  on(actions.infoUnitCommentAddError, (state, { errorMessage }) => ({ ...state, errorMessage, isCreating: false })),
);

export function reducer(state: InfoUnitCommentsState, action: Action) {
  return infoUnitCommentReducer(state, action);
}
