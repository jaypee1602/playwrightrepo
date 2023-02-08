import { NgModule } from '@angular/core';
import { PaymentMethodSelectModule } from '@app/components/payment-method-select/payment-method-select.module';
import { InfoUnitGridModule } from '@app/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { MonthTabPanelModule } from '@app/components/month-tab-panel/month-tab-panel.module';
import { MatchingComponent } from './matching.component';
import { MatchingsGridComponent } from './matchings-grid/matchings-grid.component';
import { TransactionAssignsGridComponent } from './transaction-assigns-grid/transaction-assigns-grid.component';
import { MatchedModule } from './matched/matched.module';
import { NotMatchedModule } from './not-matched/not-matched.module';
import { MatchingRoutingModule } from './matching-routing.module';

@NgModule({
  declarations: [MatchingComponent, MatchingsGridComponent, TransactionAssignsGridComponent],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    JournalEntriesGridModule,
    TealUIModule,
    MonthTabPanelModule,
    MatchedModule,
    NotMatchedModule,
    MatchingRoutingModule,
  ],
  exports: [MatchingComponent],
})
export class MatchingModule {}
