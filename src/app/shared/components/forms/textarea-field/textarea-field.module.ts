import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TextareaFieldComponent } from './textarea-field.component';

@NgModule({
  declarations: [TextareaFieldComponent],
  imports: [SharedModule],
  exports: [TextareaFieldComponent],
})
export class TextareaFieldModule {}
