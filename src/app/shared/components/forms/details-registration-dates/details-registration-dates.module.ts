import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { MonthSelectModule } from '@app/shared/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { DetailsRegistrationDatesComponent } from '@app/shared/components/forms';

@NgModule({
  declarations: [DetailsRegistrationDatesComponent],
  imports: [CostCentersSelectModule, NumberInputModule, MonthSelectModule, SharedModule],
  exports: [DetailsRegistrationDatesComponent],
})
export class DetailsRegistrationDatesModule {}
