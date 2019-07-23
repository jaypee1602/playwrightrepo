import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FileUploadComponent} from './file-upload.component';
import {ButtonModule} from '@app/components/button/button.module';
import {UploadDialogComponent} from './upload-dialog/upload-dialog.component';
import {MatButtonModule, MatCheckboxModule, MatDialogModule, MatIconModule} from '@angular/material';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import {ReactiveFormsModule} from '@angular/forms';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {CategoriesSelectModule} from '@app/components/categories-select/categories-select.module';

@NgModule({
  declarations: [
    FileUploadComponent,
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
    ButtonModule,
    CategoriesSelectModule,
    RefObjectSelectModule
  ],
  exports: [
    FileUploadComponent
  ]
})
export class FileUploadModule {
}
