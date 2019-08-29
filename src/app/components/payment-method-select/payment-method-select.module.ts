import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {PaymentMethodSelectContainer} from './payment-method-select.container';
import {ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [
    PaymentMethodSelectComponent,
    PaymentMethodSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  exports: [
    PaymentMethodSelectContainer
  ]
})
export class PaymentMethodSelectModule {
}
