import { SharedTestModule } from '@app/shared/shared.module';
import { Observable, of } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { ApiService } from '@app/core/services';
import { EntityActions } from '@app/core/entities';
import { generateMockComment, generateMockComments, InformationUnitComment } from '@app/core/models';
import { provideMockStore } from '@ngrx/store/testing';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import {
  selectNextInformationUnit,
  infoUnitCommentAdd,
  infoUnitCommentAddError,
  infoUnitCommentAddSuccess,
  infoUnitCommentDelete,
  infoUnitCommentDeleteError,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadError,
  infoUnitCommentsLoadSuccess,
} from './unifiedProcessView.actions';
import { UnifiedProcessViewEffects } from './unifiedProcessView.effects';

describe('UnifiedProcessViewEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<Action>;
  let effects: UnifiedProcessViewEffects;

  const infoUnitId = 1;
  const commentId = 1;
  const commentText = 'text';
  const comment: InformationUnitComment = generateMockComment();
  const comments: InformationUnitComment[] = generateMockComments();
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot()],
      providers: [
        UnifiedProcessViewEffects,
        {
          provide: ApiService,
          useValue: {
            getInformationUnitsForStatusRange: jest.fn(),
            getAllJournalEntriesByInfoUnitId: jest.fn(),
            getAccountsByRefObjectId: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
        provideMockStore(),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(UnifiedProcessViewEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('deleteInformationUnitSuccess', () => {
    it('should dispatch a selectNextInformationUnit action', () => {
      const action = EntityActions.InfoUnitsActions.InfoUnitDelete({ id: 1 });
      const expectedAction = selectNextInformationUnit({ order: 1 });

      actions$ = of(action);

      const expected = cold('(a|)', { a: expectedAction });
      expect(effects.deleteInformationUnitSuccess$).toBeObservable(expected);
    });
  });

  describe('getInfoUnitComments', () => {
    it('should return an RefObjLoadSuccess action, with reference objects, on success', () => {
      const action = infoUnitCommentsLoad({ infoUnitId });
      const outcome = infoUnitCommentsLoadSuccess({ comments });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: comments });
      const expected = cold('--b', { b: outcome });
      apiService.getInfoUnitComments = jest.fn(() => response);

      expect(effects.getInfoUnitComments$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentsLoadError action, with an error, on failure', () => {
      const action = infoUnitCommentsLoad({ infoUnitId });
      const outcome = infoUnitCommentsLoadError({
        errorMessage: error.message,
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error.message);
      const expected = cold('--b', { b: outcome });
      apiService.getInfoUnitComments = jest.fn(() => response);

      expect(effects.getInfoUnitComments$).toBeObservable(expected);
    });
  });

  describe('addInfoUnitComment', () => {
    it('should return an infoUnitCommentAddSuccess action, with comment, on success', () => {
      const action = infoUnitCommentAdd({ infoUnitId, commentText });
      const outcome = infoUnitCommentAddSuccess({ comment });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: comment });
      const expected = cold('--b', { b: outcome });
      apiService.commentInfoUnit = jest.fn(() => response);

      expect(effects.addInfoUnitComment$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentAddError action, with an error, on failure', () => {
      const action = infoUnitCommentAdd({ infoUnitId, commentText });
      const outcome = infoUnitCommentAddError({ errorMessage: error.message });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error.message);
      const expected = cold('--b', { b: outcome });
      apiService.commentInfoUnit = jest.fn(() => response);

      expect(effects.addInfoUnitComment$).toBeObservable(expected);
    });
  });

  describe('deleteInfoUnitComment', () => {
    it('should return an infoUnitCommentDeleteSuccess action, with the id, on success', () => {
      const action = infoUnitCommentDelete({ infoUnitId, commentId });
      const outcome = infoUnitCommentDeleteSuccess({ commentId });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      apiService.deleteInfoUnitComment = jest.fn(() => response);

      expect(effects.deleteInfoUnitComment$).toBeObservable(expected);
    });

    it('should return an infoUnitCommentDeleteError action, with an error, on failure', () => {
      const action = infoUnitCommentDelete({ infoUnitId, commentId });
      const outcome = infoUnitCommentDeleteError({
        errorMessage: error.message,
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error.message);
      const expected = cold('--b', { b: outcome });
      apiService.deleteInfoUnitComment = jest.fn(() => response);

      expect(effects.deleteInfoUnitComment$).toBeObservable(expected);
    });
  });
});
