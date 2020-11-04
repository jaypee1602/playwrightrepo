import {NgModule} from '@angular/core';
import {FileUploadContainer} from './file-upload.container';
import {ButtonModule} from '@app/components/button/button.module';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    FileUploadContainer,
    UploadDialogComponent
  ],
  entryComponents: [
    UploadDialogComponent
  ],
  imports: [
    SharedModule,
    ButtonModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule
  ],
  exports: [
    FileUploadContainer
  ]
})
export class FileUploadModule {
}
