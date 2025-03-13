import { NgModule } from '@angular/core';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { CashBookDetailsModule } from '@app/features/bank-accounting/cash-books/cash-book-details/cash-book-details.module';
import { SharedModule } from '@app/shared/shared.module';
import { TaxAccountsSelectModule } from '@app/shared/components/tax-accounts-select/tax-accounts-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { TableInputFilterComponent } from '@app/shared/components/table-input-filter/table-input-filter.component';
import { TableNumberInputFilterComponent } from '@app/shared/components/table-number-input-filter/table-number-input-filter.component';
import { TransactionsGridComponent } from './transactions-grid/transactions-grid.component';
import { TransactionsComponent } from './transactions.component';
import { TransactionsContainerComponent } from './trancation-container/transactions-container.component';
import { TransactionAssignDialogComponent } from './transaction-assign-dialog/transaction-assign-dialog.component';
import { ViewJournalEntryDialogComponent } from './view-journal-entry-dialog/view-journal-entry-dialog.component';
import { ViewMatchingDialogComponent } from './view-matching-dialog/view-matching-dialog.component';

@NgModule({
  declarations: [
    TransactionsComponent,
    TransactionsContainerComponent,
    TransactionAssignDialogComponent,
    ViewMatchingDialogComponent,
    ViewJournalEntryDialogComponent,
    TransactionsGridComponent,
  ],
  imports: [
    SharedModule,
    PaymentMethodSelectModule,
    CashBookDetailsModule,
    RefObjectSelectModule,
    TaxAccountsSelectModule,
    NumberInputModule,
    JournalEntriesGridModule,
    InfoUnitGridModule,
    TealUIModule,
    TableInputFilterComponent,
    TableNumberInputFilterComponent,
  ],
  exports: [TransactionsContainerComponent, TransactionsGridComponent],
})
export class TransactionsModule {}
