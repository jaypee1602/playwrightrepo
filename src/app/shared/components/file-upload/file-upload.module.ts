import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { UploadButtonModule } from '@app/shared/components/upload-button/upload-button.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { MatStepperNext } from '@angular/material/stepper';
import { FinancialAssetsSelectModule } from '../financial-assets-select/financial-assets-select.module';
import { FileUploadContainerComponent } from './file-upload.container';
import { DragAndDropDirective } from './upload-dialog/directives/drag-and-drop.directive';
import { UploadDialogComponent } from './upload-dialog/upload-dialog.component';
import { UploadZoneComponent } from './upload-zone/upload-zone.component';

@NgModule({
  declarations: [
    FileUploadContainerComponent,
    UploadDialogComponent,
    UploadZoneComponent,
    DragAndDropDirective,
  ],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    UploadButtonModule,
    TealUIModule,
    FinancialAssetsSelectModule,
    MatStepperNext,
  ],
  exports: [FileUploadContainerComponent, UploadZoneComponent, DragAndDropDirective],
})
export class FileUploadModule {}
