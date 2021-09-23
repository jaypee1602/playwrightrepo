import { NgModule } from '@angular/core';
import { TransactionsModule } from '@app/features/bank-accounting/transactions/transactions.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { MatchingComponent } from './matching.component';
import { MatchingDialogComponent } from './matching-dialog/matching-dialog.component';
import { MatchingsGridComponent } from './matchings-grid/matchings-grid.component';
import { MatchingTransactionsGridComponent } from './matching-transactions-grid/matching-transactions-grid.component';
import { TransactionAssignsGridComponent } from './transaction-assigns-grid/transaction-assigns-grid.component';

@NgModule({
  declarations: [
    MatchingComponent,
    MatchingDialogComponent,
    MatchingsGridComponent,
    MatchingTransactionsGridComponent,
    TransactionAssignsGridComponent,
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    TransactionsModule,
    PaymentMethodSelectModule,
    JournalEntriesGridModule,
  ],
  entryComponents: [MatchingDialogComponent],
  exports: [MatchingComponent],
})
export class MatchingModule {}
