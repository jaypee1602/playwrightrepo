import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { CashBooksEffects } from '@app/core/entities/cashBooks/cashBooks.effects';
import { ApiService } from '@app/core/services';
import {
  CashBooksLoad,
  CashBooksLoadSuccess,
  CashBooksLoadFail,
  UpsertCashBook,
  UpsertCashBookSuccess,
  UpsertCashBookFail,
} from '@app/core/entities/cashBooks';
import { CashBook, generateMockCashBooks, generateMockCashBook } from '@app/core/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';

describe('CashBooksEffects', () => {
  let apiService: ApiService;
  let effects: CashBooksEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CashBooksEffects,
        {
          provide: ApiService,
          useValue: {
            getCashBooks: jest.fn(),
            upsertCashBook: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(CashBooksEffects);
  });

  describe('loadCashBooks', () => {
    it('should return an UsersLoadSuccess action, with the cash books, on success', () => {
      const cashBooks: CashBook[] = generateMockCashBooks();
      const action = CashBooksLoad();
      const outcome = CashBooksLoadSuccess({ cashBooks });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: cashBooks });
      const expected = cold('--b', { b: outcome });
      apiService.getCashBooks = jest.fn(() => response);

      expect(effects.loadCashBooks$).toBeObservable(expected);
    });

    it('should return an UsersLoadFail action, with an error, on failure', () => {
      const action = CashBooksLoad();
      const outcome = CashBooksLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getCashBooks = jest.fn(() => response);

      expect(effects.loadCashBooks$).toBeObservable(expected);
    });
  });

  describe('upsertCashBook', () => {
    it('should return an UpsertCashBookSuccess action, with the cash book, on success', () => {
      const cashBook: CashBook = generateMockCashBook();
      const action = UpsertCashBook({ cashBook });
      const outcome = UpsertCashBookSuccess({ cashBook });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: cashBook });
      const expected = cold('--b', { b: outcome });
      apiService.upsertCashBook = jest.fn(() => response);

      expect(effects.upsertCashBook$).toBeObservable(expected);
    });

    it('should return an UpsertCashBookFail action, with an error, on failure', () => {
      const cashBook: CashBook = generateMockCashBook();
      const action = UpsertCashBook({ cashBook });
      const outcome = UpsertCashBookFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.upsertCashBook = jest.fn(() => response);

      expect(effects.upsertCashBook$).toBeObservable(expected);
    });
  });
});
