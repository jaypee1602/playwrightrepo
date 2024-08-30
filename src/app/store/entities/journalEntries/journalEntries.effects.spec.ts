import { LanguageService } from '@app/shared/services/local';
import { TranslateModule } from '@ngx-translate/core';
import { SharedTestModule } from '@app/shared/shared.module';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { GeneralApiService, JournalEntriesApiService } from '@app/shared/services/api';
import { generateMockJournalEntries, generateMockJournalEntry } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import {
  JournalEntriesLoad,
  JournalEntriesLoadSuccess,
  JournalEntriesLoadFail,
  UpdateJournalEntry,
  UpdateJournalEntrySuccess,
  UpdateJournalEntryFail,
} from './journalEntries.actions';
import { JournalEntriesEffects } from './journalEntries.effects';

describe('JournalEntriesEffects', () => {
  let journalEntriesApiService: JournalEntriesApiService;
  let effects: JournalEntriesEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
      providers: [
        JournalEntriesEffects,
        LanguageService,
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: GeneralApiService,
          useValue: {
            getAllJournalEntries: jest.fn(),
            updateJournalEntry: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    journalEntriesApiService = TestBed.inject(JournalEntriesApiService);
    effects = TestBed.inject(JournalEntriesEffects);
  });

  describe('loadJournalEntries', () => {
    it('should return an JournalEntriesLoadSuccess action, with the journalEntries, on success', () => {
      const journalEntries = {
        journalEntries: generateMockJournalEntries(),
        pageable: undefined,
        infoUnitId: undefined,
        refObjectId: undefined,
      };
      const action = JournalEntriesLoad({});
      const outcome = JournalEntriesLoadSuccess({
        journalEntries: generateMockJournalEntries(),
        pageable: undefined,
        infoUnitId: undefined,
        refObjectId: undefined,
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: journalEntries });
      const expected = cold('--b', { b: outcome });
      journalEntriesApiService.getAllJournalEntries = jest.fn(() => response);

      expect(effects.loadJournalEntries$).toBeObservable(expected);
    });

    it('should return an JournalEntriesLoadFail action, with an error, on failure', () => {
      const action = JournalEntriesLoad({});
      const outcome = JournalEntriesLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      journalEntriesApiService.getAllJournalEntries = jest.fn(() => response);

      expect(effects.loadJournalEntries$).toBeObservable(expected);
    });
  });

  describe('updateJournalEntry', () => {
    it('should return an UpdateJournalEntrySuccess action, with the journalEntry, on success', () => {
      const journalEntry = generateMockJournalEntry();
      const action = UpdateJournalEntry({ journalEntry });
      const outcome = UpdateJournalEntrySuccess({ journalEntry });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: journalEntry });
      const expected = cold('--b', { b: outcome });
      journalEntriesApiService.updateJournalEntry = jest.fn(() => response);

      expect(effects.updateJournalEntry$).toBeObservable(expected);
    });

    it('should return an UpdateJournalEntryFail action, with an error, on failure', () => {
      const journalEntry = generateMockJournalEntry();
      const action = UpdateJournalEntry({ journalEntry });
      const outcome = UpdateJournalEntryFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      journalEntriesApiService.updateJournalEntry = jest.fn(() => response);

      expect(effects.updateJournalEntry$).toBeObservable(expected);
    });
  });
});
