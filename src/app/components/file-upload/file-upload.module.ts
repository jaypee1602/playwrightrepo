import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FileUploadContainer} from './file-upload.container';
import {ButtonModule} from '@app/components/button/button.module';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import {MatButtonModule, MatCheckboxModule, MatDialogModule, MatIconModule, MatTooltipModule} from '@angular/material';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {ReactiveFormsModule} from '@angular/forms';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {DirectivesModule} from '@app/core/directives/directives.module';

@NgModule({
  declarations: [
    FileUploadContainer,
    UploadDialogComponent
  ],
  entryComponents: [
    UploadDialogComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressBarModule,
    MatTooltipModule,
    ButtonModule,
    CategoriesSelectModule,
    RefObjectSelectModule,
    DirectivesModule,
    PaymentMethodSelectModule
  ],
  exports: [
    FileUploadContainer
  ]
})
export class FileUploadModule {
}
