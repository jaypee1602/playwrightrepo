import { NgModule } from '@angular/core';
import { TransactionsModule } from '@app/features/bank-accounting/transactions/transactions.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { MonthTabPanelModule } from '@app/components/month-tab-panel/month-tab-panel.module';
import { MatchingComponent } from './matching.component';
import { MatchingDialogComponent } from './matching-dialog/matching-dialog.component';
import { MatchingsGridComponent } from './matchings-grid/matchings-grid.component';
import { TransactionAssignsGridComponent } from './transaction-assigns-grid/transaction-assigns-grid.component';
import { PaymentInstancesGridComponent } from './payment-instances-grid/payment-instances-grid.component';

@NgModule({
  declarations: [
    MatchingComponent,
    MatchingDialogComponent,
    MatchingsGridComponent,
    TransactionAssignsGridComponent,
    PaymentInstancesGridComponent,
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    TransactionsModule,
    PaymentMethodSelectModule,
    JournalEntriesGridModule,
    TealUIModule,
    MonthTabPanelModule,
  ],
  exports: [MatchingComponent],
})
export class MatchingModule {}
