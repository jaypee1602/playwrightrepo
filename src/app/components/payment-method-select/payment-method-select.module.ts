import {NgModule} from '@angular/core';
import {PaymentMethodSelectComponent} from './payment-method-select.component';
import {PaymentMethodSelectContainer} from './payment-method-select.container';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    PaymentMethodSelectComponent,
    PaymentMethodSelectContainer
  ],
  imports: [
    SharedModule
  ],
  exports: [
    PaymentMethodSelectContainer
  ]
})
export class PaymentMethodSelectModule {
}
