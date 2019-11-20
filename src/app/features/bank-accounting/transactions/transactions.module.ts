import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterModule} from '@angular/router';
import {
  MatIconModule,
  MatProgressSpinnerModule,
  MatTableModule,
  MatCheckboxModule, MatSelectModule, MatInputModule, MatPaginatorModule
} from '@angular/material';
import {TransactionsComponent} from './transactions.component';
import {TransactionsGridComponent} from './transactions-grid/transactions-grid.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {CashBookDetailsModule} from '@app/features/bank-accounting/cash-book-details/cash-book-details.module';

@NgModule({
  declarations: [
    TransactionsComponent,
    TransactionsGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    PaymentMethodSelectModule,
    MatSelectModule,
    MatInputModule,
    MatPaginatorModule,
    RouterModule,
    CashBookDetailsModule
  ],
  exports: [
    TransactionsComponent,
    TransactionsGridComponent
  ]
})
export class TransactionsModule {
}
