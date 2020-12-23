import { SharedTestModule } from './../../../../shared/shared.module';
import {CashbookTransactionsGridComponent} from './cashbook-transactions-grid.component';
import {createComponentFactory, Spectator} from '@ngneat/spectator/jest';
import {generateMockTransactions, Transaction} from '@app/core/models';
import { TranslateModule } from '@ngx-translate/core';

describe('TransactionsGridComponent', () => {

  const createComponent = createComponentFactory({
    component: CashbookTransactionsGridComponent,
    imports: [
      SharedTestModule.forRoot(),
      TranslateModule.forRoot(),
    ]
  });

  let spectator: Spectator<CashbookTransactionsGridComponent>;

  beforeEach(() => spectator = createComponent());

  const transactions: Transaction[] = generateMockTransactions();

  it('should create', () => {
    const component = spectator.component;
    expect(component).toBeTruthy();
  });

  it('should set values to table when transactions input is set', () => {
    const component = spectator.component;

    spectator.setInput('transactions', transactions);

    expect(component.dataSource.data).toBe(transactions);
  });

  it('should not set values to table when transactions=null', () => {
    const component = spectator.component;

    spectator.setInput('transactions', null);

    expect(component.dataSource).toBeUndefined();
  });

  it('should set cancelColumn column to table when isCanceling input is set', () => {
    const component = spectator.component;

    spectator.setInput('transactions', transactions);
    spectator.setInput('isCanceling', true);

    expect(component.displayedColumns).toContain('cancelColumn');
  });

  it('should not set cancelColumn column to table when isCanceling=false', () => {
    const component = spectator.component;

    spectator.setInput('transactions', transactions);
    spectator.setInput('isCanceling', false);

    expect(component.displayedColumns).not.toContain('cancelColumn');
  });
});
