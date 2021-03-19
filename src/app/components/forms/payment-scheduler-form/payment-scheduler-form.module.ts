import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DetailsRegistrationFormModule } from '@app/components/forms/details-registration-form/details-registration-form.module';
import { SharedModule } from '@app/shared/shared.module';
import { ScheduleGridModule } from './schedule-grid/schedule-grid.module';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';

@NgModule({
  declarations: [PaymentSchedulerFormComponent],
  imports: [
    SharedModule.forRoot(),
    ScheduleGridModule,
    DetailsRegistrationFormModule,
    CostCentersSelectModule,
    NumberInputModule,
  ],
  exports: [PaymentSchedulerFormComponent],
})
export class PaymentSchedulerFormModule {}
