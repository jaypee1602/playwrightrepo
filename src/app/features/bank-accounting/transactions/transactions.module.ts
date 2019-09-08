import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TransactionsComponent} from './transactions.component';
import {TransactionsGridComponent} from './transactions-grid/transactions-grid.component';
import {
  MatIconModule,
  MatProgressSpinnerModule,
  MatTableModule,
  MatCheckboxModule, MatSelectModule, MatInputModule
} from '@angular/material';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';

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
    MatInputModule
  ],
  exports: [
    TransactionsComponent,
    TransactionsGridComponent
  ]
})
export class TransactionsModule {
}
