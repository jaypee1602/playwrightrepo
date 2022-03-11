import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';

@NgModule({
  declarations: [InfoUnitFilePreviewComponent],
  imports: [SharedModule],
  exports: [InfoUnitFilePreviewComponent],
})
export class InfoUnitFilePreviewModule {}
