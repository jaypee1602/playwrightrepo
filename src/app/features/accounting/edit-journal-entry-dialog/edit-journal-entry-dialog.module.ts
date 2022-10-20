import { NgModule } from '@angular/core';
import { CostCentersSelectModule } from '@app/components/cost-center-select/cost-centers-select.module';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { MonthSelectModule } from '@app/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { AccountService } from '@app/core/services';
import { TaxAccountsSelectModule } from '@app/components/tax-accounts-select/tax-accounts-select.module';
import { TealUIModule } from '@teal-ui';
import { EditJournalEntryDialogComponent } from './edit-journal-entry-dialog.component';

@NgModule({
  declarations: [EditJournalEntryDialogComponent],
  imports: [
    NumberInputModule,
    CostCentersSelectModule,
    MonthSelectModule,
    TaxAccountsSelectModule,
    SharedModule,
    TealUIModule,
  ],
  exports: [EditJournalEntryDialogComponent],
  providers: [AccountService],
})
export class EditJournalEntryDialogModule {}
