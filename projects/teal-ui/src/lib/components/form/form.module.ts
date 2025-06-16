import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { TealUIDateInputComponent } from './date-input/date-input.component';
import { TealUIInputComponent } from './input/input.component';
import { TealUISelectComponent } from './select/select.component';
import { TealUIImageInputComponent } from './image-input/image-input.component';

const components = [
  TealUISelectComponent,
  TealUIInputComponent,
  TealUIDateInputComponent,
  TealUIImageInputComponent,
];

@NgModule({
  imports: [CommonModule, ...components],
  exports: [...components],
})
export class TealUIFormComponentsModule {}
