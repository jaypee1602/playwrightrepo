import { NumberInputComponent } from './number-input.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material';
import { FormsModule } from '@angular/forms';
import { CommaToDecimalDirective } from '@app/core/directives/comma-to-decimal.directive';

@NgModule({
  declarations: [
    NumberInputComponent,
    CommaToDecimalDirective
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule
  ],
  exports: [
    NumberInputComponent
  ]
})
export class NumberInputModule { }
