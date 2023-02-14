import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { TransactionsModule } from '../../transactions/transactions.module';
import { MatchingDialogComponent } from './matching-dialog/matching-dialog.component';
import { NotMatchedComponent } from './not-matched.component';
import { PaymentInstancesGridComponent } from './payment-instances-grid/payment-instances-grid.component';

const COMPONENTS_TO_EXPORT = [NotMatchedComponent, PaymentInstancesGridComponent, MatchingDialogComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, TransactionsModule],
})
export class NotMatchedModule {}
