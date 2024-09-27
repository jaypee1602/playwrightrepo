import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { NumberInputModule } from '@app/shared/components/number-input/number-input.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { BankImportModalComponent } from '@app/features/bank-accounting/payments/bank-import-modal/bank-import-modal.component';
import { NgOptimizedImage } from '@angular/common';
import { PaymentsGridComponent } from './payments-grid/payments-grid.component';
import { PaymentsComponent } from './payments.component';

@NgModule({
  declarations: [PaymentsComponent, PaymentsGridComponent, BankImportModalComponent],
  imports: [
    SharedModule,
    CardViewModule,
    RefObjectSelectModule,
    NumberInputModule,
    TealUIModule,
    NgOptimizedImage,
  ],
  exports: [PaymentsComponent, PaymentsGridComponent],
})
export class PaymentsModule {}
