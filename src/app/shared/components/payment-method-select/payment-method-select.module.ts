import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { PaymentMethodSelectComponent } from './payment-method-select.component';
import { PaymentMethodSelectContainerComponent } from './payment-method-select.container';

@NgModule({
  declarations: [PaymentMethodSelectComponent, PaymentMethodSelectContainerComponent],
  imports: [SharedModule],
  exports: [PaymentMethodSelectContainerComponent],
})
export class PaymentMethodSelectModule {}
