import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { TextareaFieldModule } from '@app/shared/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { CashBookDetailsComponent } from './cash-book-details.component';
import { TransactionFieldsComponent } from './transaction-fields/transaction-fields.component';
import { CashbookTransactionsGridComponent } from './cashbook-transactions-grid/cashbook-transactions-grid.component';
import { CancelTransactionDialogComponent } from './cancel-transaction-dialog/cancel-transaction-dialog.component';

@NgModule({
  declarations: [
    CashBookDetailsComponent,
    TransactionFieldsComponent,
    CashbookTransactionsGridComponent,
    CancelTransactionDialogComponent,
  ],
  imports: [SharedModule, CardViewModule, NumberInputModule, TextareaFieldModule, TealUIModule],
  exports: [CashBookDetailsComponent, CashbookTransactionsGridComponent],
})
export class CashBookDetailsModule {}
