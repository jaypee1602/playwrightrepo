import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnifiedProcessViewComponent } from './unifiedProcessView.component';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { InfoUnitGridModule } from '@app/components/info-unit-grid/info-unit-grid.module';
import { InfoUnitFilePreviewModule } from '@app/components/info-unit-file-preview/info-unit-file-preview.module';

@NgModule({
  declarations: [
    UnifiedProcessViewComponent
  ],
  imports: [
    CommonModule,
    FilePreviewModule,
    InfoUnitGridModule,
    InfoUnitFilePreviewModule
  ]
})
export class UnifiedProcessViewModule { }
