import {NgModule} from '@angular/core';
import {InfoUnitFormComponent} from './info-unit-form.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {ConfirmDialogComponent} from '@app/shared/components/confirm-dialog/confirm-dialog.component';
import {InfoUnitForwardModule} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import {PreRegistrationFormModule} from '@app/components/forms/pre-registration-form/pre-registration-form.module';
import {PaymentSchedulerFormModule} from '@app/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import {DetailsRegistrationFormModule} from '@app/components/forms/details-registration-form/details-registration-form.module';
import {DetailsRegistrationDatesModule} from '@app/components/forms/details-registration-dates/details-registration-dates.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {InfoUnitStatusStepperModule} from '@app/components/infoUnit/info-unit-status-stepper/info-unit-status-stepper.module';
import {ScheduleGridModule} from '../../forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitFormComponent
  ],
  entryComponents: [
    ConfirmDialogComponent
  ],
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
    InfoUnitStatusStepperModule
  ],
  exports: [
    InfoUnitFormComponent
  ]
})
export class InfoUnitFormModule {
}
