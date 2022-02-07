import { NgModule } from '@angular/core';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { InfoUnitFilePreviewModule } from '@app/components/infoUnit/info-unit-file-preview/info-unit-file-preview.module';
import { InfoUnitFormModule } from '@app/components/infoUnit/info-unit-form/info-unit-form.module';
import { InfoUnitCommentModule } from '@app/components/infoUnit/info-unit-comment/info-unit-comment.module';
import { InfoUnitForwardModule } from '@app/components/infoUnit/info-unit-forward/info-unit-forward.module';
import { InfoUnitPauseModule } from '@app/components/infoUnit/info-unit-pause/info-unit-pause.module';
import { FileUploadModule } from '@app/components/file-upload/file-upload.module';
import { SharedModule } from '@app/shared/shared.module';
import { StepperModule } from '@app/components/stepper/stepper.module';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { TealUIModule } from '@teal-ui';
import { PreAscertainedFormComponent } from './pre-ascertained-form/pre-ascertained-form.component';
import { WorkflowComponent } from './workflow/workflow.component';
import { UnifiedProcessViewComponent } from './unifiedProcessView.component';

@NgModule({
  declarations: [UnifiedProcessViewComponent, WorkflowComponent, PreAscertainedFormComponent],
  imports: [
    SharedModule,
    FilePreviewModule,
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
    TealUIModule,
  ],
})
export class UnifiedProcessViewModule {}
