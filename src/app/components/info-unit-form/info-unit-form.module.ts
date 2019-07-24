import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule, MatIconModule} from '@angular/material';
import {InfoUnitFormComponent} from './info-unit-form.component';
import {AccountingFormModule} from '@app/components/forms/accounting-form/accounting-form.module';
import {PartnerFormModule} from '@app/components/forms/partner-form/partner-form.module';
import {CategoriesTreeModule} from '@app/components/categories-tree/categories-tree.module';
import {CommentFormModule} from '@app/components/forms/comment-form/comment-form.module';
import {ContractFormModule} from '@app/components/forms/contract-form/contract-form.module';
import {InvoiceFormModule} from '@app/components/forms/invoice-form/invoice-form.module';
import {InsuranceFormModule} from '@app/components/forms/insurance-form/insurance-form.module';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {ConfirmDialogComponent} from '@app/components/confirm-dialog/confirm-dialog.component';
import {ConfirmDialogModule} from '@app/components/confirm-dialog/confirm-dialog.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {ForwardDialogComponent} from '@app/components/forward-dialog/forward-dialog.component';
import {ForwardDialogModule} from '@app/components/forward-dialog/forward-dialog.module';

@NgModule({
  declarations: [
    InfoUnitFormComponent
  ],
  entryComponents: [
    ConfirmDialogComponent,
    ForwardDialogComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatIconModule,
    AccountingFormModule,
    InsuranceFormModule,
    InvoiceFormModule,
    ContractFormModule,
    PartnerFormModule,
    CommentFormModule,
    MatButtonModule,
    CategoriesTreeModule,
    RefObjectSelectModule,
    CardViewModule,
    ConfirmDialogModule,
    ForwardDialogModule
  ],
  exports: [
    InfoUnitFormComponent
  ]
})
export class InfoUnitFormModule {
}
