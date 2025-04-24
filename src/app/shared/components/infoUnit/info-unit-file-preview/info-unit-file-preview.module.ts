import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { InfoUnitFilePreviewComponent } from './info-unit-file-preview.component';
import { FileXmlPreviewComponent } from '@app/shared/components/file-xml-preview/file-xml-preview.component';
import { NgOptimizedImage } from '@angular/common';
import { TealUIButtonComponent, TealUIButtonGroupComponent } from '@teal-ui';

@NgModule({
  declarations: [InfoUnitFilePreviewComponent],
  imports: [
    SharedModule,
    FileXmlPreviewComponent,
    NgOptimizedImage,
    TealUIButtonGroupComponent,
    TealUIButtonComponent,
  ],
  exports: [InfoUnitFilePreviewComponent],
})
export class InfoUnitFilePreviewModule {}
