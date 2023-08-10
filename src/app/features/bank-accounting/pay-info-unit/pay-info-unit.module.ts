import { NgModule } from '@angular/core';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { PaymentsModule } from '@app/features/bank-accounting/payments/payments.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { PayInfoUnitComponent } from './pay-info-unit.component';
import { BankAccountCardsComponent } from '../bank-account-cards/bank-account-cards.component';
import { PaymentItemComponent } from './payment-item/payment-item.component';
import { PayInfoUnitGridComponent } from './pay-info-unit-grid/pay-info-unit-grid.component';

@NgModule({
  declarations: [
    PayInfoUnitComponent,
    BankAccountCardsComponent,
    PaymentItemComponent,
    PayInfoUnitGridComponent,
  ],
  imports: [SharedModule, InfoUnitGridModule, PaymentsModule, RefObjectSelectModule, TealUIModule],
  exports: [PayInfoUnitComponent],
})
export class PayInfoUnitModule {}
