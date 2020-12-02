import {NgModule} from '@angular/core';
import {PaymentsComponent} from './payments.component';
import {PaymentsGridComponent} from './payments-grid/payments-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {BankSearchSelectModule} from '@app/components/bank-search/bank-search-select.module';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {SharedModule} from '@app/shared/shared.module';
import {ButtonModule} from '@app/components/button/button.module';

@NgModule({
  declarations: [
    PaymentsComponent,
    PaymentsGridComponent,
    ImportBankDialogComponent
  ],
  entryComponents: [
    ImportBankDialogComponent
  ],
  imports: [
    SharedModule,
    CardViewModule,
    RefObjectSelectModule,
    BankSearchSelectModule,
    ButtonModule
  ],
  exports: [
    PaymentsComponent,
    PaymentsGridComponent
  ]
})
export class PaymentsModule {
}
