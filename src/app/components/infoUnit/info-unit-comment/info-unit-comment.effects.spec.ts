import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable, of} from 'rxjs';
import {InfoUnitCommentsEffects} from './info-unit-comment.effects';
import {ApiService, ConfirmDialogService} from '@app/core/services';
import {
  infoUnitCommentAdd,
  infoUnitCommentAddSuccess,
  infoUnitCommentAddError,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadSuccess,
  infoUnitCommentsLoadError,
  infoUnitCommentDelete,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentDeleteError
} from './info-unit-comment.actions';
import {InformationUnitComment, generateMockComments, generateMockComment} from '@app/core/models/infoUnitComment.model';


describe('InfoUnitCommentsEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: InfoUnitCommentsEffects;

  const infoUnitId = 1;
  const commentId = 1;
  const commentText = 'text';
  const comment: InformationUnitComment = generateMockComment();
  const comments: InformationUnitComment[] = generateMockComments();
  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        InfoUnitCommentsEffects,
        {
          provide: ApiService,
          useValue: {
            commentInfoUnit: jest.fn(),
            getInfoUnitComments: jest.fn(),
            deleteInfoUnitComment: jest.fn(),
          },
        },
        {
          provide: ConfirmDialogService,
          useValue: {
            afterConfirm: jest.fn(() => of(true)),
          },
        },
        provideMockActions(() => actions$)
      ],
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(InfoUnitCommentsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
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
      const outcome = infoUnitCommentsLoadError({errorMessage: error});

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
      const outcome = infoUnitCommentAddError({errorMessage: error});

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
      const outcome = infoUnitCommentDeleteError({errorMessage: error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteInfoUnitComment = jest.fn(() => response);

      expect(effects.deleteInfoUnitComment$).toBeObservable(expected);
    });
  });
});
