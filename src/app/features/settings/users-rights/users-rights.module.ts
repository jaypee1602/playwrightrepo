import {NgModule} from '@angular/core';
import {UsersRightsComponent} from './users-rights.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {TagInputModule} from 'ngx-chips';
import {ButtonModule} from '@app/components/button/button.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    UsersRightsComponent
  ],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    TagInputModule,
    ButtonModule
  ],
  exports: [
    UsersRightsComponent
  ]
})
export class UsersRightsModule {
}
