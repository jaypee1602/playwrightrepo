import { NgModule } from '@angular/core';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';
import { AccountsSelectModule } from '../../accounts-select/accounts-select.module';
import { ScheduleGridModule } from './schedule-grid/schedule-grid.module';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PaymentSchedulerFormComponent
  ],
  imports: [
    SharedModule.forRoot(),
    ScheduleGridModule,
    DetailsRegistrationFormModule,
    CostCentersSelectModule,
    AccountsSelectModule,
    NumberInputModule,
  ],
  exports: [
    PaymentSchedulerFormComponent
  ]
})
export class PaymentSchedulerFormModule { }
