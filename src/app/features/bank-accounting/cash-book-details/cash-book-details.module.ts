import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CashBookDetailsComponent} from './cash-book-details.component';
import {TransactionFieldsComponent} from './transaction-fields/transaction-fields.component';
import {
  MatButtonModule,
  MatDatepickerModule,
  MatDialogModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {CashbookTransactionsGridComponent} from './cashbook-transactions-grid/cashbook-transactions-grid.component';
import {CancelTransactionDialogComponent} from './cancel-transaction-dialog/cancel-transaction-dialog.component';
import {TextareaFieldModule} from '@app/components/forms/textarea-field/textarea-field.module';
import {DirectivesModule} from '@app/core/directives/directives.module';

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
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatIconModule,
    MatDatepickerModule,
    MatSelectModule,
    MatDialogModule,
    MatSortModule,
    CardViewModule,
    NumberInputModule,
    TextareaFieldModule,
    DirectivesModule
  ],
  exports: [
    CashBookDetailsComponent,
    CashbookTransactionsGridComponent
  ]
})
export class CashBookDetailsModule {
}
