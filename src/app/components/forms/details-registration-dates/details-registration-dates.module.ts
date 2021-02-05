import {NgModule} from '@angular/core';
import {DetailsRegistrationDatesComponent} from './details-registration-dates.component';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {MonthSelectModule} from '@app/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    DetailsRegistrationDatesComponent
  ],
  imports: [
    CostCentersSelectModule,
    NumberInputModule,
    MonthSelectModule,
    SharedModule
  ],
  exports: [
    DetailsRegistrationDatesComponent
  ]
})
export class DetailsRegistrationDatesModule {
}
