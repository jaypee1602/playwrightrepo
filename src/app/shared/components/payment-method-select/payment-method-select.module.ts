import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { PaymentMethodSelectComponent } from './payment-method-select.component';
import { PaymentMethodSelectContainer } from './payment-method-select.container';

@NgModule({
  declarations: [PaymentMethodSelectComponent, PaymentMethodSelectContainer],
  imports: [SharedModule],
  exports: [PaymentMethodSelectContainer],
})
export class PaymentMethodSelectModule {}
