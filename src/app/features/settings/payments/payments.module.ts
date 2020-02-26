import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatCheckboxModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatTableModule,
  MatSelectModule, MatDialogModule, MatSortModule
} from '@angular/material';
import {PaymentsComponent} from './payments.component';
import {PaymentsGridComponent} from './payments-grid/payments-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {PaymentFieldsComponent} from './payment-fields/payment-fields.component';
import {PaymentFieldsContainer} from './payment-fields/payment-fields.container';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {EditAccountDialogComponent} from './edit-account-dialog/edit-account-dialog.component';

@NgModule({
  declarations: [
    PaymentsComponent,
    PaymentsGridComponent,
    PaymentFieldsContainer,
    PaymentFieldsComponent,
    ImportBankDialogComponent,
    EditAccountDialogComponent
  ],
  entryComponents: [
    ImportBankDialogComponent,
    EditAccountDialogComponent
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
    RefObjectSelectModule,
    MatSelectModule,
    FormsModule,
    MatDialogModule,
    BankSearchSelectModule,
    MatSortModule,
  ],
  exports: [
    PaymentsComponent,
    PaymentsGridComponent
  ]
})
export class PaymentsModule {
}
