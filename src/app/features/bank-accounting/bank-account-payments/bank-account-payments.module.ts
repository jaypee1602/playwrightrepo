import {NgModule} from '@angular/core';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BankAccountPaymentsComponent} from './bank-account-payments.component';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {BankAccountPaymentsGridComponent} from './bank-account-payments-grid/bank-account-payments-grid.component';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    BankAccountPaymentsComponent,
    BankAccountPaymentsGridComponent
  ],
  imports: [
    SharedModule,
    PaymentMethodSelectModule,
    RefObjectSelectModule,
  ],
  exports: [
    BankAccountPaymentsComponent
  ]
})
export class BankAccountPaymentsModule {
}
