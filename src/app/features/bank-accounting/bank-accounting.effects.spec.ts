import {Observable} from 'rxjs';
import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {ApiService} from '@app/core/services';
import {BankAccountingEffects} from './bank-accounting.effects';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {
  createMatching,
  createMatchingSuccess,
  createMatchingFail,
  loadInformationUnit,
  loadInformationUnitSuccess,
  loadInformationUnitFail,
  createTransaction,
  createTransactionSuccess,
  createTransactionFail,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail
} from './bank-accounting.actions';
import {generateMockInfoUnit, InformationUnit} from '@app/core/models';


describe('RefObjEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: BankAccountingEffects;

  const infoUnit: InformationUnit = generateMockInfoUnit();
  const cashBookTransaction = {
    bookingText: 'text',
    amount: 100,
    valueDate: '2018-01-02'
  };
  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        BankAccountingEffects,
        {
          provide: ApiService,
          useValue: {
            createMatching: jest.fn(),
            getInformationUnitById: jest.fn(),
            createCashBookTransaction: jest.fn(),
            getCashBookTransactions: jest.fn()
          },
        },
        provideMockActions(() => actions$)
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
      ]
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(BankAccountingEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('createMatching', () => {
    it('should return an createMatchingSuccess action, on success', () => {
      const action = createMatching({informationUnitIds: [1, 2], transactionIds: [1]});
      const outcome = createMatchingSuccess();

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.createMatching = jest.fn(() => response);

      expect(effects.createMatching$).toBeObservable(expected);
    });

    it('should return an createMatchingFail action, with an error, on failure', () => {
      const action = createMatching({informationUnitIds: [1, 2], transactionIds: [1]});
      const outcome = createMatchingFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.createMatching = jest.fn(() => response);

      expect(effects.createMatching$).toBeObservable(expected);
    });
  });

  describe('loadInformationUnit', () => {
    it('should return an loadInformationUnitSuccess action, with infoUnit id, on success', () => {
      const action = loadInformationUnit({id: infoUnit.id});
      const outcome = loadInformationUnitSuccess({infoUnitForPay: infoUnit});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: infoUnit});
      const expected = cold('--b', {b: outcome});
      apiService.getInformationUnitById = jest.fn(() => response);

      expect(effects.loadInformationUnit$).toBeObservable(expected);
    });

    it('should return an loadInformationUnitFail action, with an error, on failure', () => {
      const action = loadInformationUnit({id: infoUnit.id});
      const outcome = loadInformationUnitFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getInformationUnitById = jest.fn(() => response);

      expect(effects.loadInformationUnit$).toBeObservable(expected);
    });
  });

  describe('createTransaction', () => {
    it('should return an createTransactionSuccess action, with cash-book transactions, on success', () => {
      const action = createTransaction({cashBookTransaction, cashBookId: 1});
      const outcome = createTransactionSuccess({cashBookTransactions: [cashBookTransaction]});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: [cashBookTransaction]});
      const expected = cold('--b', {b: outcome});
      apiService.createCashBookTransaction = jest.fn(() => response);

      expect(effects.createTransaction$).toBeObservable(expected);
    });

    it('should return an createTransactionFail action, with an error, on failure', () => {
      const action = createTransaction({cashBookTransaction, cashBookId: 1});
      const outcome = createTransactionFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.createCashBookTransaction = jest.fn(() => response);

      expect(effects.createTransaction$).toBeObservable(expected);
    });
  });

  describe('loadCashBookTransactions', () => {
    it('should return an loadCashBookTransactionsSuccess action, with cash-book transactions, on success', () => {
      const action = loadCashBookTransactions({cashBookId: 1});
      const outcome = loadCashBookTransactionsSuccess({cashBookTransactions: [cashBookTransaction]});

      actions$ = hot('-a---', {a: action});
      const response = cold('-a|', {a: [cashBookTransaction]});
      const expected = cold('--b', {b: outcome});
      apiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });

    it('should return an loadCashBookTransactionsFail action, with an error, on failure', () => {
      const action = loadCashBookTransactions({cashBookId: 1});
      const outcome = loadCashBookTransactionsFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });
  });
});
