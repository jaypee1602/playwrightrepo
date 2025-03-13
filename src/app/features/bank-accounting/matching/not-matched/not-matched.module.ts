import { NgModule } from '@angular/core';
import { TableInputFilterComponent } from '@app/shared/components/table-input-filter/table-input-filter.component';
import { TableNumberInputFilterComponent } from '@app/shared/components/table-number-input-filter/table-number-input-filter.component';
import { SharedModule } from '@app/shared/shared.module';
import { TransactionsModule } from '../../transactions/transactions.module';
import { MatchingDialogComponent } from './matching-dialog/matching-dialog.component';
import { NotMatchedComponent } from './not-matched.component';
import { PaymentInstancesGridComponent } from './payment-instances-grid/payment-instances-grid.component';

const COMPONENTS_TO_EXPORT = [NotMatchedComponent, PaymentInstancesGridComponent, MatchingDialogComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, TransactionsModule, TableInputFilterComponent, TableNumberInputFilterComponent],
})
export class NotMatchedModule {}
