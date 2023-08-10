import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { MonthSelectModule } from '@app/shared/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TaxAccountsSelectModule } from '@app/shared/components/tax-accounts-select/tax-accounts-select.module';
import { TealUIModule } from '@teal-ui';
import { DetailsRegistrationFormComponent } from './details-registration-form.component';

@NgModule({
  declarations: [DetailsRegistrationFormComponent],
  imports: [
    SharedModule,
    CostCentersSelectModule,
    NumberInputModule,
    MonthSelectModule,
    TaxAccountsSelectModule,
    TealUIModule,
  ],
  exports: [DetailsRegistrationFormComponent],
})
export class DetailsRegistrationFormModule {}
