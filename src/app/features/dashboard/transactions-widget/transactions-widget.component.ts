import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  getPaging,
  EntityActions,
  getBankAccountIds,
  getTransactionsAll,
  getTransactionsIsLoading,
} from '@app/core/entities';
import { Paging, Transaction } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-transactions-widget',
  templateUrl: './transactions-widget.component.html',
})
export class TransactionsWidgetComponent implements OnInit {
  transactions$: Observable<Transaction[]>;

  isLoading$: Observable<boolean>;

  paging$: Observable<Paging>;

  bankAccountIds: number[] = [];

  constructor(private store: Store<State>) {
    this.transactions$ = this.store.select(getTransactionsAll);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
    this.paging$ = this.store.select(getPaging);
  }

  ngOnInit(): void {
    this.store
      .select(getBankAccountIds)
      .pipe(untilDestroyed(this))
      .subscribe((bankAccountIds: number[]) => {
        if (bankAccountIds && bankAccountIds.length) {
          this.loadTransactions(bankAccountIds);
          this.bankAccountIds = bankAccountIds;
        }
      });
  }

  onPaginate({ page, size }: { page: number; size: number }): void {
    this.loadTransactions(this.bankAccountIds, page, size);
  }

  loadTransactions(bankAccountIds: number[], page = 0, size = 5): void {
    this.store.dispatch(
      EntityActions.TransactionsActions.TransactionsLoad({
        bankAccountIds,
        page,
        size,
      }),
    );
  }
}
