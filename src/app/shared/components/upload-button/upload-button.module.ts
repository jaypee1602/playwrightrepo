import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { UploadButtonComponent } from './upload-button.component';

@NgModule({
  declarations: [UploadButtonComponent],
  imports: [CommonModule, SharedModule, TealUIModule],
  exports: [UploadButtonComponent],
})
export class UploadButtonModule {}
