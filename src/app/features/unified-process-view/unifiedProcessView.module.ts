import { CdkStepperModule } from '@angular/cdk/stepper';
import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { CostCentersSelectModule } from '@app/shared/components/cost-center-select/cost-centers-select.module';
import { FileUploadModule } from '@app/shared/components/file-upload/file-upload.module';
import { FinancialAssetsSelectModule } from '@app/shared/components/financial-assets-select/financial-assets-select.module';
import { DetailsRegistrationDatesModule } from '@app/shared/components/forms/details-registration-dates/details-registration-dates.module';
import { DetailsRegistrationFormModule } from '@app/shared/components/forms/details-registration-form/details-registration-form.module';
import { PartnerFieldsModule } from '@app/shared/components/forms/partner-fields/partner-fields.module';
import { PaymentSchedulerFormModule } from '@app/shared/components/forms/payment-scheduler-form/payment-scheduler-form.module';
import { InfoUnitCommentModule } from '@app/shared/components/infoUnit/info-unit-comment/info-unit-comment.module';
import { InfoUnitFilePreviewModule } from '@app/shared/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { InfoUnitFormModule } from '@app/shared/components/infoUnit/info-unit-form/info-unit-form.module';
import { InfoUnitForwardModule } from '@app/shared/components/infoUnit/info-unit-forward/info-unit-forward.module';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { InfoUnitPauseModule } from '@app/shared/components/infoUnit/info-unit-pause/info-unit-pause.module';
import { PartnersSelectModule } from '@app/shared/components/partners-select/partners-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { StepperModule } from '@app/shared/components/stepper/stepper.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { ExtendBookingsComponent } from '@app/features/unified-process-view/workflow/extend-bookings/extend-bookings.component';
import { NumberFormatterDirective } from '@app/shared/directives/input-transformation/number-formatter.directive';
import { CdkAccordion, CdkAccordionItem } from '@angular/cdk/accordion';
import { ScheduleGridModule } from '@app/shared/components/forms/payment-scheduler-form/schedule-grid/schedule-grid.module';
import { EditBookingDialogModule } from '@app/features/accounting/bookings-review/edit-booking-dialog/edit-booking-dialog.module';
import { PreAscertainedFormComponent } from './pre-ascertained-form/pre-ascertained-form.component';
import { UnifiedProcessViewComponent } from './unifiedProcessView.component';
import { PaymentsForApproveGridComponent } from './workflow/payments-for-approve-grid/payments-for-approve-grid.component';
import { SummaryComponent } from './workflow/summary/summary.component';
import { WorkflowComponent } from './workflow/workflow.component';

@NgModule({
  declarations: [
    UnifiedProcessViewComponent,
    WorkflowComponent,
    PreAscertainedFormComponent,
    SummaryComponent,
    PaymentsForApproveGridComponent,
    ExtendBookingsComponent,
  ],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    InfoUnitFilePreviewModule,
    InfoUnitFormModule,
    InfoUnitCommentModule,
    InfoUnitForwardModule,
    InfoUnitPauseModule,
    FileUploadModule,
    StepperModule,
    CdkStepperModule,
    RefObjectSelectModule,
    CostCentersSelectModule,
    CategoriesSelectModule,
    PaymentMethodSelectModule,
    PartnersSelectModule,
    PartnerFieldsModule,
    DetailsRegistrationDatesModule,
    DetailsRegistrationFormModule,
    TealUIModule,
    PaymentSchedulerFormModule,
    FinancialAssetsSelectModule,
    NumberFormatterDirective,
    CdkAccordionItem,
    CdkAccordion,
    ScheduleGridModule,
    EditBookingDialogModule,
  ],
})
export class UnifiedProcessViewModule {}
