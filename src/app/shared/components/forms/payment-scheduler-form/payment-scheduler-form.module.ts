import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { ScheduleGridModule } from './schedule-grid/schedule-grid.module';
import { PaymentSchedulerFormComponent } from './payment-scheduler-form.component';

@NgModule({
  declarations: [PaymentSchedulerFormComponent],
  imports: [
    SharedModule,
    ScheduleGridModule,
    DetailsRegistrationFormModule,
    CostCentersSelectModule,
    NumberInputModule,
    TealUIModule,
  ],
  exports: [PaymentSchedulerFormComponent],
})
export class PaymentSchedulerFormModule {}
