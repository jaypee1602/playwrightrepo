import {reducer, initialState} from './info-unit-comment.reducer';
import {InfoUnitCommentActions} from './info-unit-comment.actions';
import {generateMockComment, generateMockComments, InformationUnitComment} from '@app/core/models/infoUnitComment.model';

describe('InfoUnitComments Reducer', () => {

  const infoUnitId = 1;
  const commentId = 1;
  const commentText = 'text';
  const comment: InformationUnitComment = generateMockComment();
  const comments: InformationUnitComment[] = generateMockComments();
  const error = new Error('some error') as any;

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[InfoUnitComments API] Comments Load', () => {
    it('should toggle isLoading in state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentsLoad({infoUnitId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isLoading: true
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Success', () => {
    it('should load comments to state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentsLoadSuccess({comments});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments,
        isLoading: false
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = InfoUnitCommentActions.infoUnitCommentsLoadError({errorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isLoading: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete', () => {
    it('should toggle isDeleting in state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentDelete({infoUnitId, commentId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isDeleting: true
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Success', () => {
    it('should remove comment from state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentDeleteSuccess({commentId});
      const state = reducer(initialState, InfoUnitCommentActions.infoUnitCommentAddSuccess({comment}));
      expect(state).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreating: false
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...initialState,
        comments: state.comments.filter(item => item.id !== commentId),
        isDeleting: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = InfoUnitCommentActions.infoUnitCommentDeleteError({errorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isDeleting: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add', () => {
    it('should toggle isCreating in state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentAdd({infoUnitId, commentText});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreating: true
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Success', () => {
    it('should add comment to state', () => {
      const action = InfoUnitCommentActions.infoUnitCommentAddSuccess({comment});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreating: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Error', () => {
    it('should add errorMessage to state on error', () => {
      const action = InfoUnitCommentActions.infoUnitCommentAddError({errorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isCreating: false
      });
    });
  });
});
