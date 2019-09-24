import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatCheckboxModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatTableModule
} from '@angular/material';
import {PaymentsComponent} from './payments.component';
import {PaymentsGridComponent} from './payments-grid/payments-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {UpsertPaymentComponent} from './upsert-payment/upsert-payment.component';
import {PaymentFieldsComponent} from './payment-fields/payment-fields.component';
import {PaymentFieldsContainer} from './payment-fields/payment-fields.container';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';

@NgModule({
  declarations: [
    PaymentsComponent,
    PaymentsGridComponent,
    UpsertPaymentComponent,
    PaymentFieldsContainer,
    PaymentFieldsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    CardViewModule,
    MatCheckboxModule,
    RefObjectSelectModule
  ],
  exports: [
    PaymentsComponent
  ]
})
export class PaymentsModule {
}
