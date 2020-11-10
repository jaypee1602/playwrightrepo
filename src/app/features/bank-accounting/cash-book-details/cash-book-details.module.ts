import {NgModule} from '@angular/core';
import {CashBookDetailsComponent} from './cash-book-details.component';
import {TransactionFieldsComponent} from './transaction-fields/transaction-fields.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {CashbookTransactionsGridComponent} from './cashbook-transactions-grid/cashbook-transactions-grid.component';
import {CancelTransactionDialogComponent} from './cancel-transaction-dialog/cancel-transaction-dialog.component';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    CashBookDetailsComponent,
    TransactionFieldsComponent,
    CashbookTransactionsGridComponent,
    CancelTransactionDialogComponent
  ],
  entryComponents: [
    CancelTransactionDialogComponent
  ],
  imports: [
    SharedModule,
    CardViewModule,
    NumberInputModule,
    TextareaFieldModule
  ],
  exports: [
    CashBookDetailsComponent,
    CashbookTransactionsGridComponent
  ]
})
export class CashBookDetailsModule {
}
