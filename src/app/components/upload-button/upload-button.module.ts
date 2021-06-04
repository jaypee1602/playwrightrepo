import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { UploadButtonComponent } from './upload-button.component';

@NgModule({
  declarations: [UploadButtonComponent],
  imports: [CommonModule, SharedModule],
  exports: [UploadButtonComponent],
})
export class UploadButtonModule {}
