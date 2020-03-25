import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RefObjectPaymentMethodSelectComponent} from './ref-object-payment-method-select.component';
import {ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule, MatTooltipModule} from '@angular/material';

@NgModule({
  declarations: [
    RefObjectPaymentMethodSelectComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatTooltipModule
  ],
  exports: [
    RefObjectPaymentMethodSelectComponent
  ]
})
export class RefObjectPaymentMethodSelectModule {
}
