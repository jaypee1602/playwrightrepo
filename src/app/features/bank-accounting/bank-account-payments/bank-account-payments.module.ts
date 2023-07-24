import { NgModule } from '@angular/core';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { BankAccountPaymentsComponent } from './bank-account-payments.component';
import { BankAccountPaymentsGridComponent } from './bank-account-payments-grid/bank-account-payments-grid.component';

@NgModule({
  declarations: [BankAccountPaymentsComponent, BankAccountPaymentsGridComponent],
  imports: [SharedModule, PaymentMethodSelectModule, RefObjectSelectModule],
  exports: [BankAccountPaymentsComponent],
})
export class BankAccountPaymentsModule {}
