import { NumberInputComponent } from './number-input.component';
import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    NumberInputComponent
  ],
  imports: [
    SharedModule
  ],
  exports: [
    NumberInputComponent
  ]
})
export class NumberInputModule { }
