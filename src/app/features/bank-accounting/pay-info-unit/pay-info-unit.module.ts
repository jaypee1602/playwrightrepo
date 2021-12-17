import { NgModule } from '@angular/core';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { PaymentsModule } from '@app/features/settings/payments/payments.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { PayInfoUnitComponent } from './pay-info-unit.component';
import { BankAccountComponent } from '../bank-account-card/bank-account-card.component';
import { PaymentItemComponent } from '../payment-item/payment-item.component';
import { PayInfoUnitGridComponent } from './pay-info-unit-grid/pay-info-unit-grid.component';

@NgModule({
  declarations: [PayInfoUnitComponent, BankAccountComponent, PaymentItemComponent, PayInfoUnitGridComponent],
  imports: [SharedModule, InfoUnitGridModule, PaymentsModule, RefObjectSelectModule, TealUIModule],
  exports: [PayInfoUnitComponent],
})
export class PayInfoUnitModule {}
