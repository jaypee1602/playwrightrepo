import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { generateMockTransactions, Transaction } from '@app/core/models';
import { SharedTestModule } from '@app/shared/shared.module';
import { TranslateModule } from '@ngx-translate/core';
import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { TransactionsListComponent } from './transactions-list.component';

describe('TransactionsListComponent', () => {
  const createComponent = createComponentFactory({
    component: TransactionsListComponent,
    imports: [
      BrowserAnimationsModule,
      CommonModule,
      MatCardModule,
      MatTableModule,
      MatPaginatorModule,
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
      StoreModule.forRoot(fromStore.reducers, {
        metaReducers: fromStore.metaReducers,
      }),
    ],
  });

  let spectator: Spectator<TransactionsListComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  const transactions: Partial<Transaction>[] = generateMockTransactions();
  const paging = {
    currentPageNumber: 1,
    hasPreviousPage: false,
    nextPageNumber: 2,
    pageSize: 10,
    totalElements: 100,
  };

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });

  it('should set values to table when transactions input is set', () => {
    const { component } = spectator;

    spectator.setInput('transactions', transactions);

    expect(component.dataSource.data).toBe(transactions);
  });

  it('should not set values to table when transactions=null', () => {
    const { component } = spectator;

    spectator.setInput('transactions', null);

    expect(component.dataSource).toBeUndefined();
  });

  it('should set values to table when paging input is set', () => {
    const { component } = spectator;

    spectator.setInput('paging', paging);

    expect(component.pageIndex).toBe(paging.currentPageNumber);
    expect(component.pageSize).toBe(paging.pageSize);
  });

  it('should not set values to table when paging=null', () => {
    const { component } = spectator;

    spectator.setInput('paging', null);

    expect(component.pageIndex).toBeUndefined();
    expect(component.pageSize).toBeUndefined();
  });
});
