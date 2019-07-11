import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';

@NgModule({
  declarations: [
    InfoUnitFilePreviewComponent
  ],
  imports: [
    CommonModule,
    FilePreviewModule
  ],
  exports: [
    InfoUnitFilePreviewComponent
  ]
})
export class InfoUnitFilePreviewModule { }
