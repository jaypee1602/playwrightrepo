import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { TransactionsEffects } from '@app/core/entities/transactions/transactions.effects';
import { ApiService } from '@app/core/services';
import {
  Transaction,
  generateMockTransactions,
} from '@app/core/models/transaction.model';
import { Paging } from '@app/core/models';
import {
  TransactionsLoad,
  TransactionsLoadSuccess,
  TransactionsLoadFail,
} from './transactions.actions';

describe('TransactionsEffects', () => {
  let apiService: ApiService;
  let effects: TransactionsEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TransactionsEffects,
        {
          provide: ApiService,
          useValue: {
            getTransactions: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(TransactionsEffects);
  });

  describe('TransactionsLoad', () => {
    it('should return an TransactionsLoadSuccess action, with transactions and paging, on success', () => {
      const transactions: Transaction[] = generateMockTransactions();
      const paymentId = 1;
      const page = 2;
      const size = 5;
      const paging: Paging = {
        currentPageNumber: 2,
        hasPreviousPage: true,
        nextPageNumber: 3,
        pageSize: 5,
      };
      const action = TransactionsLoad({ paymentId, page, size });
      const outcome = TransactionsLoadSuccess({ transactions, paging });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: { transactions, page } });
      const expected = cold('--c', {
        c: {
          transactions,
          paging: paging.currentPageNumber,
          type: outcome.type,
        },
      });
      apiService.getTransactions = jest.fn(() => response);

      expect(effects.loadTransactions$).toBeObservable(expected);
    });

    it('should return an TransactionsLoadFail action, with an error, on failure', () => {
      const paymentId = 1;
      const page = 2;
      const size = 5;
      const action = TransactionsLoad({ paymentId, page, size });
      const outcome = TransactionsLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getTransactions = jest.fn(() => response);

      expect(effects.loadTransactions$).toBeObservable(expected);
    });
  });
});
