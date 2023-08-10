import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { InfoUnitForwardModule } from '@app/shared/components/infoUnit/info-unit-forward/info-unit-forward.module';
import { PreRegistrationFormModule } from '@app/shared/components/forms/pre-registration-form/pre-registration-form.module';
import { PaymentSchedulerFormModule } from '@app/shared/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { DetailsRegistrationDatesModule } from '@app/shared/components/forms/details-registration-dates/details-registration-dates.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { ScheduleGridModule } from '../../forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { InfoUnitFormComponent } from './info-unit-form.component';

@NgModule({
  declarations: [InfoUnitFormComponent],
  imports: [
    SharedModule,
    CardViewModule,
    InfoUnitForwardModule,
    PreRegistrationFormModule,
    DetailsRegistrationFormModule,
    PartnersSelectModule,
    PartnerFieldsModule,
    PaymentSchedulerFormModule,
    DetailsRegistrationDatesModule,
    ScheduleGridModule,
    TealUIModule,
  ],
  exports: [InfoUnitFormComponent],
})
export class InfoUnitFormModule {}
