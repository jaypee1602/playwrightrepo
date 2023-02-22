import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { TransactionsEffects } from '@app/core/entities/transactions/transactions.effects';
import { Transaction, generateMockTransactions, Paging } from '@app/core/models';
import { Action, StoreModule } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import * as fromStore from '@app/core/store';
import { RefObjectService } from '@app/core/services';
import { TransactionsLoad, TransactionsLoadSuccess, TransactionsLoadFail } from './transactions.actions';

describe('TransactionsEffects', () => {
  let bankAccountsApiService: BankAccountsApiService;
  let effects: TransactionsEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TransactionsEffects,
        {
          provide: BankAccountsApiService,
          useValue: {
            getTransactions: jest.fn(),
          },
        },
        {
          provide: RefObjectService,
          useValue: {
            getLastStoredRefObjectId: jest.fn(),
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

    bankAccountsApiService = TestBed.inject(BankAccountsApiService);
    effects = TestBed.inject(TransactionsEffects);
  });

  describe('TransactionsLoad', () => {
    it('should return an TransactionsLoadSuccess action, with transactions and paging, on success', () => {
      const transactions: Transaction[] = generateMockTransactions();
      const bankAccountIds = [1];
      const page = 2;
      const size = 5;
      const paging: Paging = {
        currentPageNumber: 2,
        hasPreviousPage: true,
        nextPageNumber: 3,
        pageSize: 5,
        totalElements: 100,
      };
      const action = TransactionsLoad({ bankAccountIds, page, size });
      const outcome = TransactionsLoadSuccess({ transactions, paging });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: { transactions, page } });
      const expected = cold('--c', {
        c: {
          transactions,
          type: outcome.type,
        },
      });
      bankAccountsApiService.getTransactions = jest.fn(() => response);

      expect(effects.loadTransactions$).toBeObservable(expected);
    });

    it('should return an TransactionsLoadFail action, with an error, on failure', () => {
      const bankAccountIds = [1];
      const page = 2;
      const size = 5;
      const action = TransactionsLoad({ bankAccountIds, page, size });
      const outcome = TransactionsLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      bankAccountsApiService.getTransactions = jest.fn(() => response);

      expect(effects.loadTransactions$).toBeObservable(expected);
    });
  });
});
