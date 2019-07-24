import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UnifiedProcessViewComponent} from './unifiedProcessView.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import {InfoUnitGridModule} from '@app/components/info-unit-grid/info-unit-grid.module';
import {InfoUnitFilePreviewModule} from '@app/components/info-unit-file-preview/info-unit-file-preview.module';
import {InfoUnitFormModule} from '@app/components/info-unit-form/info-unit-form.module';
import {FileUploadModule} from '@app/components/file-upload/file-upload.module';
import {ButtonModule} from '@app/components/button/button.module';

@NgModule({
  declarations: [
    UnifiedProcessViewComponent
  ],
  imports: [
    CommonModule,
    FilePreviewModule,
    InfoUnitGridModule,
    InfoUnitFilePreviewModule,
    InfoUnitFormModule,
    FileUploadModule,
    ButtonModule
  ]
})
export class UnifiedProcessViewModule {
}
