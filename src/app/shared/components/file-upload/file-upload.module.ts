import { NgModule } from '@angular/core';
import { CategoriesSelectModule } from '@app/shared/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { UploadButtonModule } from '@app/shared/components/upload-button/upload-button.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { UploadDialogComponent } from './upload-dialog/upload-dialog.component';
import { FileUploadContainer } from './file-upload.container';
import { UploadZoneComponent } from './upload-zone/upload-zone.component';
import { DragAndDropDirective } from './upload-dialog/directives/drag-and-drop.directive';

@NgModule({
  declarations: [FileUploadContainer, UploadDialogComponent, UploadZoneComponent, DragAndDropDirective],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    UploadButtonModule,
    TealUIModule,
  ],
  exports: [FileUploadContainer],
})
export class FileUploadModule {}
