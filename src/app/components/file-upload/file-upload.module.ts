import { NgModule } from '@angular/core';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { CategoriesSelectModule } from '@app/components/categories-select/categories-select.module';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { UploadDialogComponent } from './upload-dialog/upload-dialog.component';
import { FileUploadContainer } from './file-upload.container';

@NgModule({
  declarations: [FileUploadContainer, UploadDialogComponent],
  entryComponents: [UploadDialogComponent],
  imports: [
    SharedModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
  ],
  exports: [FileUploadContainer],
})
export class FileUploadModule {}
