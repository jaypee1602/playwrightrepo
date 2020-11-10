import {NgModule} from '@angular/core';
import {InfoUnitFilePreviewComponent} from './info-unit-file-preview.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    InfoUnitFilePreviewComponent
  ],
  imports: [
    SharedModule,
    FilePreviewModule
  ],
  exports: [
    InfoUnitFilePreviewComponent
  ]
})
export class InfoUnitFilePreviewModule {
}
