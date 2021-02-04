import {NgModule} from '@angular/core';
import {DetailsRegistrationFormComponent} from './details-registration-form.component';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {MonthSelectModule} from '@app/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    DetailsRegistrationFormComponent
  ],
  imports: [
    SharedModule,
    CostCentersSelectModule,
    NumberInputModule,
    MonthSelectModule
  ],
  exports: [
    DetailsRegistrationFormComponent
  ]
})
export class DetailsRegistrationFormModule {
}
