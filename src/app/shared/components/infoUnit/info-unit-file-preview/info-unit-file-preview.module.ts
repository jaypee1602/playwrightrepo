import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';
import { FileXmlPreviewComponent } from '@app/shared/components/file-xml-preview/file-xml-preview.component';
import { NgOptimizedImage } from '@angular/common';

@NgModule({
  declarations: [InfoUnitFilePreviewComponent],
  imports: [SharedModule, FileXmlPreviewComponent, NgOptimizedImage],
  exports: [InfoUnitFilePreviewComponent],
})
export class InfoUnitFilePreviewModule {}
