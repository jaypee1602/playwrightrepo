import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {PaymentMethodSelectContainer} from './payment-method-select.container';
import {ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule, MatTooltipModule} from '@angular/material';

@NgModule({
  declarations: [
    PaymentMethodSelectComponent,
    PaymentMethodSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatTooltipModule
  ],
  exports: [
    PaymentMethodSelectContainer
  ]
})
export class PaymentMethodSelectModule {
}
