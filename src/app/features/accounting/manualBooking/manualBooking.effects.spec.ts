import {Observable} from 'rxjs';
import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {ApiService} from '@app/core/services';
import {ManualBookingEffects} from './manualBooking.effects';
import {
  addManualBooking,
  addManualBookingSuccess,
  addManualBookingError,
  getAccountsByRefObject,
  getAccountsByRefObjectSuccess,
  getAccountsByRefObjectError,
  getJournalEntriesByRefObject,
  getJournalEntriesByRefObjectSuccess,
  getJournalEntriesByRefObjectError,
  deleteJournalEntryById,
  deleteJournalEntryByIdSuccess,
  deleteJournalEntryByIdError
} from './manualBooking.actions';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {generateMockJournalEntry, generateMockJournalEntries} from '@app/core/models/journalEntry.model';
import {generateMockAccounts} from '@app/core/models/account.model';


describe('RefObjEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: ManualBookingEffects;

  const entry = generateMockJournalEntry();
  const journalEntries = generateMockJournalEntries();
  const refObjectId = 1;
  const entryId = 2;
  const accounts = generateMockAccounts();
  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ManualBookingEffects,
        {
          provide: ApiService,
          useValue: {
            createJournalEntryByRefObjectId: jest.fn(),
            getAccountsByRefObjectId: jest.fn(),
            getJournalEntriesByRefObjectId: jest.fn(),
            deleteJournalEntry: jest.fn()
          },
        },
        provideMockActions(() => actions$)
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ]
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(ManualBookingEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('addManualBooking', () => {
    it('should return an getJournalEntriesByRefObject action, with refObjectId, on success', () => {
      const action = addManualBooking({entry, refObjectId});
      const outcome = addManualBookingSuccess();

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.createJournalEntryByRefObjectId = jest.fn(() => response);

      expect(effects.addManualBooking$).toBeObservable(expected);
    });

    it('should return an addManualBookingError action, with an error, on failure', () => {
      const action = addManualBooking({entry, refObjectId});
      const outcome = addManualBookingError({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.createJournalEntryByRefObjectId = jest.fn(() => response);

      expect(effects.addManualBooking$).toBeObservable(expected);
    });
  });

  describe('getDataOnRefObjectSelect', () => {
    it('should return an getAccountsByRefObjectSuccess action, with accounts, on success', () => {
      const action = getAccountsByRefObject({refObjectId});
      const outcome = getAccountsByRefObjectSuccess({accounts});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: {accounts}});
      const expected = cold('--b', {b: outcome});
      apiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getDataOnRefObjectSelect$).toBeObservable(expected);
    });

    it('should return an getAccountsByRefObjectError action, with an error, on failure', () => {
      const action = getAccountsByRefObject({refObjectId});
      const outcome = getAccountsByRefObjectError({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getDataOnRefObjectSelect$).toBeObservable(expected);
    });
  });

  describe('getJournalEntriesOnRefObjectSelect', () => {
    it('should return an getJournalEntriesByRefObjectSuccess action, with journalEntries, on success', () => {
      const action = getJournalEntriesByRefObject({refObjectId});
      const outcome = getJournalEntriesByRefObjectSuccess({journalEntries});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: {journalEntries}});
      const expected = cold('--b', {b: outcome});
      apiService.getJournalEntriesByRefObjectId = jest.fn(() => response);

      expect(effects.getJournalEntriesOnRefObjectSelect$).toBeObservable(expected);
    });

    it('should return an getJournalEntriesByRefObjectError action, with an error, on failure', () => {
      const action = getJournalEntriesByRefObject({refObjectId});
      const outcome = getJournalEntriesByRefObjectError({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.getJournalEntriesByRefObjectId = jest.fn(() => response);

      expect(effects.getJournalEntriesOnRefObjectSelect$).toBeObservable(expected);
    });
  });

  describe('deleteJournalEntryById', () => {
    it('should return an deleteJournalEntryByIdSuccess action, with entryId, on success', () => {
      const action = deleteJournalEntryById({entryId, resolve: () => null});
      const outcome = deleteJournalEntryByIdSuccess({entryId});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.deleteJournalEntry = jest.fn(() => response);

      expect(effects.deleteJournalEntryById$).toBeObservable(expected);
    });

    it('should return an deleteJournalEntryByIdError action, with an error, on failure', () => {
      const action = deleteJournalEntryById({entryId, resolve: () => null});
      const outcome = deleteJournalEntryByIdError({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteJournalEntry = jest.fn(() => response);

      expect(effects.deleteJournalEntryById$).toBeObservable(expected);
    });
  });
});


