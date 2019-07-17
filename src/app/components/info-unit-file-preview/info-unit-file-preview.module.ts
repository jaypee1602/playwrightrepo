import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { MatButtonModule, MatIconModule } from '@angular/material';

@NgModule({
  declarations: [
    InfoUnitFilePreviewComponent
  ],
  imports: [
    CommonModule,
    FilePreviewModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    InfoUnitFilePreviewComponent
  ]
})
export class InfoUnitFilePreviewModule { }
