import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { MonthSelectModule } from '@app/components/month-select/month-select.module';
import { TaxAccountsSelectModule } from '@app/components/tax-accounts-select/tax-accounts-select.module';
import { TealUIModule } from '@teal-ui';
import { ManualBookingFormComponent } from './manual-booking-form.component';

@NgModule({
  declarations: [ManualBookingFormComponent],
  imports: [
    CostCentersSelectModule,
    NumberInputModule,
    MonthSelectModule,
    TaxAccountsSelectModule,
    SharedModule,
    TealUIModule,
  ],
  exports: [ManualBookingFormComponent],
})
export class ManualBookingFormModule {}
