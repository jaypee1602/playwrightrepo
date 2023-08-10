import { NgModule } from '@angular/core';
import { MonthTabPanelModule } from '@app/shared/components/month-tab-panel/month-tab-panel.module';
import { SharedModule } from '@app/shared/shared.module';
import { TransactionAssignComponent } from '@app/features/bank-accounting/matching/transaction-assign/transaction-assign.component';
import { TransactionAssignsGridComponent } from './transaction-assigns-grid/transaction-assigns-grid.component';

const COMPONENTS_TO_EXPORT = [TransactionAssignComponent, TransactionAssignsGridComponent];

@NgModule({
  declarations: [...COMPONENTS_TO_EXPORT],
  exports: [...COMPONENTS_TO_EXPORT],
  imports: [SharedModule, MonthTabPanelModule],
})
export class TransactionAssignModule {}
