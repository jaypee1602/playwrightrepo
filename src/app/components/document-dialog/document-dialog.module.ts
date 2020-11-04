import {NgModule} from '@angular/core';
import {DocumentDialogComponent} from './document-dialog.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    DocumentDialogComponent
  ],
  imports: [
    SharedModule,
    FilePreviewModule,
  ],
  exports: [
    DocumentDialogComponent
  ]
})
export class DocumentDialogModule {
}
