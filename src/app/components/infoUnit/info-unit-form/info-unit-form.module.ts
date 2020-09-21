import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatCardModule,
  MatChipsModule,
  MatExpansionModule,
  MatIconModule,
  MatProgressSpinnerModule,
  MatTooltipModule,
} from '@angular/material';
import {InfoUnitFormComponent} from './info-unit-form.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';
import {ConfirmDialogModule} from '@app/components/confirm-dialog/confirm-dialog.module';
import {InfoUnitForwardModule} from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import {PreRegistrationFormModule} from '@app/components/forms/pre-registration-form/pre-registration-form.module';
import {PaymentSchedulerFormModule} from '@app/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import {DetailsRegistrationFormModule} from '@app/components/forms/details-registration-form/details-registration-form.module';
import {DetailsRegistrationDatesModule} from '@app/components/forms/details-registration-dates/details-registration-dates.module';
import {PartnersSelectModule} from '@app/components/partners-select/partners-select.module';
import {PartnerFieldsModule} from '@app/components/forms/partner-fields/partner-fields.module';
import {InfoUnitStatusStepperModule} from '@app/components/infoUnit/info-unit-status-stepper/info-unit-status-stepper.module';
import {RouterModule} from '@angular/router';
import {ScheduleGridModule} from '../../forms/payment-scheduler-form/schedule-grid/schedule-grid.module';

@NgModule({
  declarations: [
    InfoUnitFormComponent
  ],
  entryComponents: [
    ConfirmDialogComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    MatCardModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    CardViewModule,
    InfoUnitForwardModule,
    PreRegistrationFormModule,
    DetailsRegistrationFormModule,
    ConfirmDialogModule,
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
