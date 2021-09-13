import { SharedTestModule } from '@app/shared/shared.module';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { TranslateModule } from '@ngx-translate/core';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { TransactionAssignsGridComponent } from './transaction-assigns-grid.component';
import { MatchingTransactionsGridComponent } from '../matching-transactions-grid/matching-transactions-grid.component';

describe('TransactionAssignsGridComponent', () => {
  const createComponent = createComponentFactory({
    declarations: [MatchingTransactionsGridComponent],
    component: TransactionAssignsGridComponent,
    imports: [SharedTestModule.forRoot(), TranslateModule.forRoot(), JournalEntriesGridModule],
  });

  let spectator: Spectator<TransactionAssignsGridComponent>;

  beforeEach(() => {
    spectator = createComponent();
  });

  it('should create', () => {
    const { component } = spectator;
    expect(component).toBeTruthy();
  });
});
