import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {CashBookDetailsComponent} from './cash-book-details.component';
import {TransactionFieldsComponent} from './transaction-fields/transaction-fields.component';
import {
  MatButtonModule,
  MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTableModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {TransactionsGridComponent} from './transactions-grid/transactions-grid.component';

@NgModule({
  declarations: [
    CashBookDetailsComponent,
    TransactionFieldsComponent,
    TransactionsGridComponent,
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
    CardViewModule,
    NumberInputModule
  ],
  exports: [
    CashBookDetailsComponent
  ]
})
export class CashBookDetailsModule {
}
