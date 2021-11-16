import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { BankSearchSelectModule } from '@app/components/bank-search/bank-search-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { TealUIModule } from '@teal-ui';
import { ImportBankDialogComponent } from './import-bank-dialog/import-bank-dialog.component';
import { PaymentsGridComponent } from './payments-grid/payments-grid.component';
import { PaymentsComponent } from './payments.component';

@NgModule({
  declarations: [PaymentsComponent, PaymentsGridComponent, ImportBankDialogComponent],
  entryComponents: [ImportBankDialogComponent],
  imports: [
    SharedModule,
    CardViewModule,
    RefObjectSelectModule,
    BankSearchSelectModule,
    NumberInputModule,
    TealUIModule,
  ],
  exports: [PaymentsComponent, PaymentsGridComponent],
})
export class PaymentsModule {}
