import { generateMockComment, generateMockComments, InformationUnitComment } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { reducer, initialState } from './unifiedProcessView.reducer';
import {
  selectInformationUnit,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadSuccess,
  infoUnitCommentsLoadError,
  infoUnitCommentDelete,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentAddSuccess,
  infoUnitCommentDeleteError,
  infoUnitCommentAdd,
  infoUnitCommentAddError,
} from './unifiedProcessView.actions';

describe('unifiedProcessView Reducer', () => {
  const id = 1;

  const infoUnitId = 1;
  const commentId = 1;
  const commentText = 'text';
  const comment: InformationUnitComment = generateMockComment();
  const comments: InformationUnitComment[] = generateMockComments();
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[UnifiedProcessView] select infoUnit', () => {
    it('should add selectedInfoUnitId to state', () => {
      const action = selectInformationUnit({ id });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        selectedInfoUnitId: id,
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load', () => {
    it('should toggle isLoadingComments in state', () => {
      const action = infoUnitCommentsLoad({ infoUnitId });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isLoadingComments: true,
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Success', () => {
    it('should load comments to state', () => {
      const action = infoUnitCommentsLoadSuccess({ comments });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments,
        isLoadingComments: false,
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = infoUnitCommentsLoadError({ errorMessage: error.message });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error.message,
        isLoadingComments: false,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete', () => {
    it('should toggle isDeletingComment in state', () => {
      const action = infoUnitCommentDelete({ infoUnitId, commentId });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isDeletingComment: true,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Success', () => {
    it('should remove comment from state', () => {
      const action = infoUnitCommentDeleteSuccess({ commentId });
      const state = reducer(initialState, infoUnitCommentAddSuccess({ comment }));
      expect(state).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreatingComment: false,
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...initialState,
        comments: state.comments.filter((item) => item.id !== commentId),
        isDeletingComment: false,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = infoUnitCommentDeleteError({
        errorMessage: error.message,
      });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error.message,
        isDeletingComment: false,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add', () => {
    it('should toggle isCreatingComment in state', () => {
      const action = infoUnitCommentAdd({ infoUnitId, commentText });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreatingComment: true,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Success', () => {
    it('should add comment to state', () => {
      const action = infoUnitCommentAddSuccess({ comment });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreatingComment: false,
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = infoUnitCommentAddError({ errorMessage: error.message });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error.message,
        isCreatingComment: false,
      });
    });
  });
});
