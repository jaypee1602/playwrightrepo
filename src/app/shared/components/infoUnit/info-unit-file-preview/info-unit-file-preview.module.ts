import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';
import { FileXmlPreviewComponent } from '@app/shared/components/file-xml-preview/file-xml-preview.component';

@NgModule({
  declarations: [InfoUnitFilePreviewComponent],
  imports: [SharedModule, FileXmlPreviewComponent],
  exports: [InfoUnitFilePreviewComponent],
})
export class InfoUnitFilePreviewModule {}
