import {Observable, of} from 'rxjs';
import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {ApiService} from '@app/core/services';
import {Store} from '@ngrx/store';
import {UnifiedProcessViewEffects} from './unifiedProcessView.effects';
import {
  loadInformationUnits,
  selectNextInformationUnit,
  deleteInformationUnitSuccess,
  deleteJournalEntry,
  loadJournalEntries,
  loadJournalEntriesSuccess,
  loadJournalEntriesFail,
  infoUnitCommentAdd,
  infoUnitCommentAddError,
  infoUnitCommentAddSuccess,
  infoUnitCommentDelete,
  infoUnitCommentDeleteError,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadError,
  infoUnitCommentsLoadSuccess
} from './unifiedProcessView.actions';
import {EntityActions} from '@app/core/entities';
import {generateMockComment, generateMockComments, generateMockJournalEntries, InformationUnitComment} from '@app/core/models';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';



describe('UnifiedProcessViewEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: UnifiedProcessViewEffects;
  let store: MockStore<{detailsForm: any}>;

  const infoUnitId = 1;
  const commentId = 1;
  const commentText = 'text';
  const comment: InformationUnitComment = generateMockComment();
  const comments: InformationUnitComment[] = generateMockComments();
  const journalEntries = generateMockJournalEntries();
  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UnifiedProcessViewEffects,
        {
          provide: ApiService,
          useValue: {
            getInformationUnitsForStatusRange: jest.fn(),
            getAllJournalEntriesByInfoUnitId: jest.fn(),
            getAccountsByRefObjectId: jest.fn()
          },
        },
        provideMockActions(() => actions$),
        provideMockStore()
      ]
    });

    apiService = TestBed.get(ApiService);
    store = TestBed.get(Store);
    effects = TestBed.get(UnifiedProcessViewEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('deleteInformationUnitSuccess', () => {
    it('should dispatch a selectNextInformationUnit action', () => {
      const action = EntityActions.InfoUnitsActions.InfoUnitDelete({id: 1});
      const expectedAction = selectNextInformationUnit({order: 1});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.deleteInformationUnitSuccess$).toBeObservable(expected);
    });
  });

  describe('deleteInformationUnitSuccess2', () => {
    it('should dispatch a deleteInformationUnitSuccess action', () => {
      const action = EntityActions.InfoUnitsActions.InfoUnitDelete({id: 1});
      const expectedAction = deleteInformationUnitSuccess({id: 1});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.deleteInformationUnitSuccess2$).toBeObservable(expected);
    });
  });

  describe('deleteInformationUnitSuccess2', () => {
    it('should dispatch a deleteInformationUnitSuccess action', () => {
      const action = EntityActions.InfoUnitsActions.InfoUnitDelete({id: 1});
      const expectedAction = deleteInformationUnitSuccess({id: 1});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.deleteInformationUnitSuccess2$).toBeObservable(expected);
    });
  });

  describe('uploadFileSuccess', () => {
    it('should dispatch a loadInformationUnits action', () => {
      const action = FileUploadActions.uploadFilesSuccess({successMessage: 'message'});
      const expectedAction = loadInformationUnits();

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.uploadFileSuccess$).toBeObservable(expected);
    });
  });

  describe('loadJournalEntries', () => {
    it('should return an loadJournalEntriesSuccess action, with journalEntries, on success', () => {
      const action = loadJournalEntries({infoUnitId: 1});
      const outcome = loadJournalEntriesSuccess({journalEntries});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: journalEntries});
      const expected = cold('--b', {b: outcome});
      apiService.getAllJournalEntriesByInfoUnitId = jest.fn(() => response);

      expect(effects.loadJournalEntries$).toBeObservable(expected);
    });

    it('should return an loadJournalEntriesFail action, with an error, on failure', () => {
      const action = loadJournalEntries({infoUnitId: 1});
      const outcome = loadJournalEntriesFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.getAllJournalEntriesByInfoUnitId = jest.fn(() => response);

      expect(effects.loadJournalEntries$).toBeObservable(expected);
    });
  });

  describe('deleteJournalEntry', () => {
    it('should dispatch a loadJournalEntries action', () => {
      const action = deleteJournalEntry({entryId: 1, infoUnitId: 1});
      const expectedAction = loadJournalEntries({infoUnitId: 1});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.deleteJournalEntry$).toBeObservable(expected);
    });
  });

  describe('getInfoUnitComments', () => {
    it('should return an RefObjLoadSuccess action, with reference objects, on success', () => {
      const action = infoUnitCommentsLoad({infoUnitId});
      const outcome = infoUnitCommentsLoadSuccess({comments});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: comments});
      const expected = cold('--b', {b: outcome});
      apiService.getInfoUnitComments = jest.fn(() => response);

      expect(effects.getInfoUnitComments$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentsLoadError action, with an error, on failure', () => {
      const action = infoUnitCommentsLoad({infoUnitId});
      const outcome = infoUnitCommentsLoadError({commentsErrorMessage: error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.getInfoUnitComments = jest.fn(() => response);

      expect(effects.getInfoUnitComments$).toBeObservable(expected);
    });
  });

  describe('addInfoUnitComment', () => {
    it('should return an infoUnitCommentAddSuccess action, with comment, on success', () => {
      const action = infoUnitCommentAdd({infoUnitId, commentText});
      const outcome = infoUnitCommentAddSuccess({comment});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: comment});
      const expected = cold('--b', {b: outcome});
      apiService.commentInfoUnit = jest.fn(() => response);

      expect(effects.addInfoUnitComment$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentAddError action, with an error, on failure', () => {
      const action = infoUnitCommentAdd({infoUnitId, commentText});
      const outcome = infoUnitCommentAddError({commentsErrorMessage: error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.commentInfoUnit = jest.fn(() => response);

      expect(effects.addInfoUnitComment$).toBeObservable(expected);
    });
  });

  describe('deleteInfoUnitComment', () => {
    it('should return an infoUnitCommentDeleteSuccess action, with the id, on success', () => {
      const action = infoUnitCommentDelete({infoUnitId, commentId});
      const outcome = infoUnitCommentDeleteSuccess({commentId});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.deleteInfoUnitComment = jest.fn(() => response);

      expect(effects.deleteInfoUnitComment$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentDeleteError action, with an error, on failure', () => {
      const action = infoUnitCommentDelete({infoUnitId, commentId});
      const outcome = infoUnitCommentDeleteError({commentsErrorMessage: error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteInfoUnitComment = jest.fn(() => response);

      expect(effects.deleteInfoUnitComment$).toBeObservable(expected);
    });
  });

});


