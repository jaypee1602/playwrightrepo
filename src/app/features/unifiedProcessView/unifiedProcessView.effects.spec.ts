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
  loadAccounts,
  loadAccountsSuccess,
  loadAccountsFail
} from './unifiedProcessView.actions';
import {EntityActions} from '@app/core/entities';
import {generateMockAccounts, generateMockJournalEntries} from '@app/core/models';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';


describe('UnifiedProcessViewEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: UnifiedProcessViewEffects;
  let store: MockStore<{detailsForm: any}>;

  const journalEntries = generateMockJournalEntries();
  const accounts = generateMockAccounts();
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

  describe('getAccountsByRefObject', () => {
    it('should return an loadAccountsSuccess action, with accounts, on success', () => {
      const action = loadAccounts({refObjectId: 1});
      const outcome = loadAccountsSuccess({accounts});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: {accounts}});
      const expected = cold('--b', {b: outcome});
      apiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getAccountsByRefObject$).toBeObservable(expected);
    });

    it('should return an loadAccountsFail action, with an error, on failure', () => {
      const action = loadAccounts({refObjectId: 1});
      const outcome = loadAccountsFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.getAccountsByRefObjectId = jest.fn(() => response);

      expect(effects.getAccountsByRefObject$).toBeObservable(expected);
    });
  });


});


