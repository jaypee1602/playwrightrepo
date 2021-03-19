import { Observable } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { ApiService } from '@app/core/services';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {
  generateMockJournalEntry,
  generateMockJournalEntries,
} from '@app/core/models/journalEntry.model';
import {
  addManualBooking,
  addManualBookingSuccess,
  addManualBookingError,
  getJournalEntriesByRefObject,
  getJournalEntriesByRefObjectSuccess,
  getJournalEntriesByRefObjectError,
  deleteJournalEntry,
  deleteJournalEntrySuccess,
  deleteJournalEntryError,
} from './accounting.actions';
import { AccountingEffects } from './accounting.effects';

describe('AccountingEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: AccountingEffects;

  const entry = generateMockJournalEntry();
  const journalEntries = generateMockJournalEntries();
  const refObjectId = 1;
  const entryId = 2;
  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AccountingEffects,
        {
          provide: ApiService,
          useValue: {
            createJournalEntryByRefObjectId: jest.fn(),
            getJournalEntriesByRefObjectId: jest.fn(),
            deleteJournalEntry: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(AccountingEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('addManualBooking', () => {
    it('should return an getJournalEntriesByRefObject action, with refObjectId, on success', () => {
      const action = addManualBooking({ entry, refObjectId });
      const outcome = addManualBookingSuccess({
        successMessage: 'Manual booking was successfully created',
      });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      apiService.createJournalEntryByRefObjectId = jest.fn(() => response);

      expect(effects.addManualBooking$).toBeObservable(expected);
    });

    it('should return an addManualBookingError action, with an error, on failure', () => {
      const action = addManualBooking({ entry, refObjectId });
      const outcome = addManualBookingError({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.createJournalEntryByRefObjectId = jest.fn(() => response);

      expect(effects.addManualBooking$).toBeObservable(expected);
    });
  });

  describe('getJournalEntriesOnRefObjectSelect', () => {
    it('should return an getJournalEntriesByRefObjectSuccess action, with journalEntries, on success', () => {
      const action = getJournalEntriesByRefObject({ refObjectId });
      const outcome = getJournalEntriesByRefObjectSuccess({ journalEntries });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: { journalEntries } });
      const expected = cold('--b', { b: outcome });
      apiService.getJournalEntriesByRefObjectId = jest.fn(() => response);

      expect(effects.getJournalEntriesOnRefObjectSelect$).toBeObservable(
        expected,
      );
    });

    it('should return an getJournalEntriesByRefObjectError action, with an error, on failure', () => {
      const action = getJournalEntriesByRefObject({ refObjectId });
      const outcome = getJournalEntriesByRefObjectError({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.getJournalEntriesByRefObjectId = jest.fn(() => response);

      expect(effects.getJournalEntriesOnRefObjectSelect$).toBeObservable(
        expected,
      );
    });
  });

  describe('deleteJournalEntry', () => {
    it('should return an deleteJournalEntrySuccess action, with entryId, on success', () => {
      const action = deleteJournalEntry({ entryId, resolve: () => null });
      const outcome = deleteJournalEntrySuccess({ entryId });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      apiService.deleteJournalEntry = jest.fn(() => response);

      expect(effects.deleteJournalEntryById$).toBeObservable(expected);
    });

    it('should return an deleteJournalEntryError action, with an error, on failure', () => {
      const action = deleteJournalEntry({ entryId, resolve: () => null });
      const outcome = deleteJournalEntryError({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.deleteJournalEntry = jest.fn(() => response);

      expect(effects.deleteJournalEntryById$).toBeObservable(expected);
    });
  });
});
