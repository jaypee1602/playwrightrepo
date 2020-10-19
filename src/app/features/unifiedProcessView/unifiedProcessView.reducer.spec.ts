import {reducer, initialState} from './unifiedProcessView.reducer';
import {
  selectInformationUnit,
  loadInformationUnits,
  loadInformationUnitsSuccess,
  deleteInformationUnitSuccess,
  loadJournalEntriesSuccess,
  clearJournalEntries,
  deleteJournalEntry,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadSuccess,
  infoUnitCommentsLoadError,
  infoUnitCommentDelete,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentAddSuccess,
  infoUnitCommentDeleteError,
  infoUnitCommentAdd,
  infoUnitCommentAddError
} from './unifiedProcessView.actions';
import {generateMockComment, generateMockComments, generateMockJournalEntries, InformationUnitComment} from '@app/core/models';

describe('unifiedProcessView Reducer', () => {

  const id = 1;
  const entryId = 1;
  const infoUnitsIds = [1, 2];
  const journalEntries = generateMockJournalEntries('UPV');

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

  describe('[UnifiedProcessView] select infoUnit', () => {
    it('should add selectedInfoUnitId to state', () => {
      const action = selectInformationUnit({id});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        selectedInfoUnitId: id,
      });
    });
  });

  describe('[UnifiedProcessView] fetch Info units', () => {
    it('should toggle isLoading in state', () => {
      const action = loadInformationUnits();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true
      });
    });
  });

  describe('[UnifiedProcessView] fetch Info units success', () => {
    it('should toggle isLoading in state, add infoUnitsIds to state', () => {
      const action = loadInformationUnitsSuccess({infoUnitsIds});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        infoUnitsIds,
        isLoading: false
      });
    });
  });

  describe('[UnifiedProcessView] after infoUnit deleted', () => {
    it('should remove id from state', () => {
      const action = deleteInformationUnitSuccess({id});
      const state = reducer(initialState, loadInformationUnitsSuccess({infoUnitsIds}));
      expect(state).toEqual({
        ...initialState,
        infoUnitsIds,
        isLoading: false
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...state,
        infoUnitsIds: state.infoUnitsIds.filter(informationUnitId => informationUnitId !== id)
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Journal Entries Successfully', () => {
    it('should add journalEntries to state', () => {
      const action = loadJournalEntriesSuccess({journalEntries});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Journal Entries Successfully', () => {
    it('should clear journalEntries in state', () => {
      const action = clearJournalEntries();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries: null
      });
    });
  });

  describe('[UnifiedProcessView] Delete Journal Entry', () => {
    it('should remove id from state', () => {
      const action = deleteJournalEntry({entryId, infoUnitId: 1});
      const state = reducer(initialState, loadJournalEntriesSuccess({journalEntries}));
      expect(state).toEqual({
        ...initialState,
        journalEntries
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...state,
        journalEntries: state.journalEntries.filter(entry => entry.id !== entryId)
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load', () => {
    it('should toggle isLoadingComments in state', () => {
      const action = infoUnitCommentsLoad({infoUnitId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: null,
        isLoadingComments: true
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Success', () => {
    it('should load comments to state', () => {
      const action = infoUnitCommentsLoadSuccess({comments});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments,
        isLoadingComments: false
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Error', () => {
    it('should add commentsErrorMessage to state on error', () => {
      const action = infoUnitCommentsLoadError({commentsErrorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: error,
        isLoadingComments: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete', () => {
    it('should toggle isDeletingComment in state', () => {
      const action = infoUnitCommentDelete({infoUnitId, commentId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: null,
        isDeletingComment: true
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Success', () => {
    it('should remove comment from state', () => {
      const action = infoUnitCommentDeleteSuccess({commentId});
      const state = reducer(initialState, infoUnitCommentAddSuccess({comment}));
      expect(state).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreatingComment: false
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...initialState,
        comments: state.comments.filter(item => item.id !== commentId),
        isDeletingComment: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Delete Error', () => {
    it('should add commentsErrorMessage to state on error', () => {
      const action = infoUnitCommentDeleteError({commentsErrorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: error,
        isDeletingComment: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add', () => {
    it('should toggle isCreatingComment in state', () => {
      const action = infoUnitCommentAdd({infoUnitId, commentText});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: null,
        isCreatingComment: true
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Success', () => {
    it('should add comment to state', () => {
      const action = infoUnitCommentAddSuccess({comment});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        comments: [...initialState.comments, comment],
        isCreatingComment: false
      });
    });
  });

  describe('[InfoUnitComments API] Comment Add Error', () => {
    it('should add commentsErrorMessage to state on error', () => {
      const action = infoUnitCommentAddError({commentsErrorMessage: error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        commentsErrorMessage: error,
        isCreatingComment: false
      });
    });
  });
});
