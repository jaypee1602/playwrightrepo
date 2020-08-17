import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {
  MatButtonModule,
  MatProgressSpinnerModule,
  MatChipsModule,
  MatIconModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BankAccountPaymentsComponent} from './bank-account-payments.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid/bank-account-payments-grid.component';


@NgModule({
  declarations: [
    BankAccountPaymentsComponent,
    BankAccountPaymentsGridComponent
  ],
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    PaymentMethodSelectModule,
    RefObjectSelectModule,
    MatChipsModule,
    MatIconModule,
    MatSortModule,
    MatTableModule
  ],
  exports: [
    BankAccountPaymentsComponent
  ]
})
export class BankAccountPaymentsModule {
}
