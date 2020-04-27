import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UsersRightsComponent} from './users-rights.component';
import {
  MatButtonModule,
  MatIconModule,
  MatProgressSpinnerModule,
  MatMenuModule,
  MatRadioModule,
  MatSelectModule,
  MatButtonToggleModule,
  MatCheckboxModule
} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {TagInputModule} from 'ngx-chips';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ButtonModule} from '@app/components/button/button.module';
import {PaymentMethodSelectModule} from '@app/components/payment-method-select/payment-method-select.module';
import {RefObjectPaymentMethodSelectModule} from '@app/components/ref-object-payment-method-select/ref-object-payment-method-select.module';

@NgModule({
  declarations: [
    UsersRightsComponent
  ],
  imports: [
    CommonModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    MatRadioModule,
    RefObjectSelectModule,
    RefObjectPaymentMethodSelectModule,
    PaymentMethodSelectModule,
    TagInputModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonToggleModule,
    ButtonModule
  ],
  exports: [
    UsersRightsComponent
  ]
})
export class UsersRightsModule {
}
