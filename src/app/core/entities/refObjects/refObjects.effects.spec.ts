import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable, of } from 'rxjs';
import { MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { ApiService, RefObjectsApiService } from '@app/core/services';
import {
  RefObject,
  generateMockRefObjects,
  generateMockRefObject,
  generateMockAccounts,
} from '@app/core/models';
import { SharedTestModule } from '@app/shared/shared.module';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import {
  RefObjLoad,
  RefObjLoadSuccess,
  RefObjLoadFail,
  CreateRefObject,
  CreateRefObjectSuccess,
  CreateRefObjectFail,
  DeleteRefObject,
  DeleteRefObjectSuccess,
  DeleteRefObjectFail,
  UpdateRefObject,
  UpdateRefObjectSuccess,
  UpdateRefObjectFail,
  loadBookingAccounts,
  loadBookingAccountsSuccess,
  loadBookingAccountsFail,
} from './refObjects.actions';
import { RefObjEffects } from './refObjects.effects';

describe('RefObjEffects', () => {
  let refObjectsApiService: RefObjectsApiService;
  let confirmDialogService: ConfirmDialogService;
  let actions$: Observable<Action>;
  let effects: RefObjEffects;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });
  const accounts = generateMockAccounts();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RefObjEffects,
        {
          provide: ApiService,
          useValue: {
            getAllRefObjects: jest.fn(),
            createRefObject: jest.fn(),
            deleteRefObject: jest.fn(),
            updateRefObject: jest.fn(),
            getAccountsByRefObjectId: jest.fn(),
          },
        },
        {
          provide: RefObjectsApiService,
          useValue: {
            getAllRefObjects: jest.fn(),
            createRefObject: jest.fn(),
            deleteRefObject: jest.fn(),
            updateRefObject: jest.fn(),
            getAccountsByRefObjectId: jest.fn(),
          },
        },
        {
          provide: ConfirmDialogService,
          useValue: {
            afterConfirm: jest.fn(() => of(true)),
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [MatDialogModule, SharedTestModule.forRoot(), TranslateModule.forRoot()],
    });

    refObjectsApiService = TestBed.inject(RefObjectsApiService);
    confirmDialogService = TestBed.inject(ConfirmDialogService);
    effects = TestBed.inject(RefObjEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadRefObjects', () => {
    it('should return an RefObjLoadSuccess action, with reference objects, on success', () => {
      const refObjects: RefObject[] = generateMockRefObjects();
      const action = RefObjLoad();
      const outcome = RefObjLoadSuccess({ refObjects });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: refObjects });
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.getAllRefObjects = jest.fn(() => response);

      expect(effects.loadRefObjects$).toBeObservable(expected);
    });

    it('should return an RefObjLoadFail action, with an error, on failure', () => {
      const action = RefObjLoad();
      const outcome = RefObjLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      refObjectsApiService.getAllRefObjects = jest.fn(() => response);

      expect(effects.loadRefObjects$).toBeObservable(expected);
    });
  });

  describe('createRefObject', () => {
    it('should return an CreateRefObjectSuccess action, with the reference object, on success', () => {
      const refObject: RefObject = generateMockRefObject();
      const action = CreateRefObject({ refObject });
      const outcome = CreateRefObjectSuccess({ refObject });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: refObject });
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.createRefObject = jest.fn(() => response);

      expect(effects.createRefObject$).toBeObservable(expected);
    });

    it('should return an CreateRefObjectFail action, with an error, on failure', () => {
      const refObject: RefObject = generateMockRefObject();
      const action = CreateRefObject({ refObject });
      const outcome = CreateRefObjectFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      refObjectsApiService.createRefObject = jest.fn(() => response);

      expect(effects.createRefObject$).toBeObservable(expected);
    });
  });

  describe('deleteRefObject', () => {
    it('should return an DeleteRefObjectSuccess action, with the id, on success', () => {
      const id = 1;
      const action = DeleteRefObject({ id });
      const outcome = DeleteRefObjectSuccess({
        id,
        successMessage: 'Reference Object removed successfully',
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });

      confirmDialogService.afterConfirm('Wollen Sie das Bezugsobjekte wirklich löschen?', jest.fn());
      refObjectsApiService.deleteRefObject = jest.fn(() => response);

      expect(effects.deleteRefObject$).toBeObservable(expected);
    });

    it('should return an DeleteRefObjectFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeleteRefObject({ id });
      const outcome = DeleteRefObjectFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.deleteRefObject = jest.fn(() => response);

      expect(effects.deleteRefObject$).toBeObservable(expected);
    });
  });

  describe('updateRefObject', () => {
    it('should return an UpdateRefObjectSuccess action, with the reference object, on success', () => {
      const refObject: RefObject = generateMockRefObject();
      const action = UpdateRefObject({ refObject });
      const outcome = UpdateRefObjectSuccess({ refObject });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: refObject });
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.updateRefObject = jest.fn(() => response);

      expect(effects.updateRefObject$).toBeObservable(expected);
    });

    it('should return an UpdateRefObjectFail action, with an error, on failure', () => {
      const refObject: RefObject = generateMockRefObject();
      const action = UpdateRefObject({ refObject });
      const outcome = UpdateRefObjectFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      refObjectsApiService.updateRefObject = jest.fn(() => response);

      expect(effects.updateRefObject$).toBeObservable(expected);
    });
  });

  describe('loadRefObjectAfterAction', () => {
    it('should return an RefObjLoadFail action, with an error, on failure', () => {
      const refObject: RefObject = generateMockRefObject();
      const action = CreateRefObjectSuccess({ refObject });
      const outcome = RefObjLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      refObjectsApiService.getAllRefObjects = jest.fn(() => response);

      expect(effects.loadRefObjectAfterAction$).toBeObservable(expected);
    });
  });

  describe('getBookingAccountsByRefObjectId', () => {
    it('should return an loadBookingAccountsSuccess action, with accounts, on success', () => {
      const action = loadBookingAccounts({ refObjectId: 1 });
      const outcome = loadBookingAccountsSuccess({ refObjectId: 1, accounts });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: { accounts } });
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getBookingAccountsByRefObjectId$).toBeObservable(expected);
    });

    it('should return an loadBookingAccountsFail action, with an error, on failure', () => {
      const action = loadBookingAccounts({ refObjectId: 1 });
      const outcome = loadBookingAccountsFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      refObjectsApiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getBookingAccountsByRefObjectId$).toBeObservable(expected);
    });
  });
});
