import { NgModule } from '@angular/core';
import { PaymentMethodSelectModule } from '@app/shared/components/payment-method-select/payment-method-select.module';
import { InfoUnitGridModule } from '@app/shared/components/infoUnit/info-unit-grid/info-unit-grid.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntriesGridModule } from '@app/features/accounting/journal-entries-grid/journalEntries-grid.component.module';
import { TealUIModule } from '@teal-ui';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { MatchingComponent } from './matching.component';
import { MatchedModule } from './matched/matched.module';
import { NotMatchedModule } from './not-matched/not-matched.module';
import { MatchingRoutingModule } from './matching-routing.module';
import { TransactionAssignModule } from './transaction-assign/transaction-assign.module';
import { DocumentAssignModule } from '@app/features/bank-accounting/matching/document-assign/document-assign.module';

@NgModule({
  declarations: [MatchingComponent],
  imports: [
    SharedModule,
    InfoUnitGridModule,
    RefObjectSelectModule,
    PaymentMethodSelectModule,
    JournalEntriesGridModule,
    TealUIModule,
    MatchedModule,
    NotMatchedModule,
    MatchingRoutingModule,
    TransactionAssignModule,
    DocumentAssignModule,
  ],
  exports: [MatchingComponent],
})
export class MatchingModule {}
