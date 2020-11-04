import {NgModule} from '@angular/core';
import {TextareaFieldComponent} from './textarea-field.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    TextareaFieldComponent
  ],
  imports: [SharedModule],
  exports: [
    TextareaFieldComponent
  ]
})
export class TextareaFieldModule {
}
