import { NgModule } from '@angular/core';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { PaymentsModule } from '@app/features/bank-accounting/payments/payments.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { PartnerCardComponent } from '@app/features/bank-accounting/pay-info-unit/partner-card/partner-card.component';
import { PartnerIbanModalComponent } from '@app/features/bank-accounting/pay-info-unit/partner-iban-modal/partner-iban-modal.component';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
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
    PartnerIbanModalComponent,
    PartnerCardComponent,
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    PaymentsModule,
    RefObjectSelectModule,
    TealUIModule,
    PartnerFieldsModule,
  ],
  exports: [PayInfoUnitComponent],
})
export class PayInfoUnitModule {}
