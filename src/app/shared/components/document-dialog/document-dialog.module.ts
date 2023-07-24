import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { DocumentDialogComponent } from './document-dialog.component';

@NgModule({
  declarations: [DocumentDialogComponent],
  imports: [SharedModule],
  exports: [DocumentDialogComponent],
})
export class DocumentDialogModule {}
