import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TransactionsComponent} from './transactions.component';
import {TransactionsGridComponent} from './transactions-grid/transactions-grid.component';
import {MatIconModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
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
    MatProgressSpinnerModule,
    PaymentMethodSelectModule
  ],
  exports: [
    TransactionsComponent
  ]
})
export class TransactionsModule {
}
