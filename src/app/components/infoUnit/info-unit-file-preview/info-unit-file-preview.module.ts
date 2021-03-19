import { NgModule } from '@angular/core';
import { FilePreviewModule } from '@app/components/file-preview/file-preview.module';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';

@NgModule({
  declarations: [InfoUnitFilePreviewComponent],
  imports: [SharedModule, FilePreviewModule],
  exports: [InfoUnitFilePreviewComponent],
})
export class InfoUnitFilePreviewModule {}
