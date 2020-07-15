import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatButtonModule, MatDialogModule, MatIconModule} from '@angular/material';
import {DocumentDialogComponent} from './document-dialog.component';
import {FilePreviewModule} from '@app/components/file-preview/file-preview.module';

@NgModule({
  declarations: [
    DocumentDialogComponent
  ],
  imports: [
    CommonModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule,
    FilePreviewModule,
  ],
  exports: [
    DocumentDialogComponent
  ]
})
export class DocumentDialogModule {
}
