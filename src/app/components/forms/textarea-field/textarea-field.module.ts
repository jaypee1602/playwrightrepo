import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TextareaFieldComponent} from './textarea-field.component';
import {MatInputModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [
    TextareaFieldComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule
  ],
  exports: [
    TextareaFieldComponent
  ]
})
export class TextareaFieldModule {
}
