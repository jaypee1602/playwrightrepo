import {NgModule} from '@angular/core';
import {ButtonComponent} from './button.component';
import {CommonModule} from '@angular/common';
import {MatButtonModule, MatIconModule, MatTooltipModule} from '@angular/material';

@NgModule({
  declarations: [
    ButtonComponent
  ],
  imports: [
    CommonModule,
    MatTooltipModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    ButtonComponent
  ]
})
export class ButtonModule {
}
