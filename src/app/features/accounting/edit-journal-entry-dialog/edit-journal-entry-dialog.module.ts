import {NgModule} from '@angular/core';
import {EditJournalEntryDialogComponent} from './edit-journal-entry-dialog.component';
import {CostCentersSelectModule} from '@app/components/cost-center-select/cost-centers-select.module';
import {AccountsSelectModule} from '@app/components/accounts-select/accounts-select.module';
import {NumberInputModule} from '@app/components/number-input/number-input.module';
import {MonthSelectModule} from '@app/components/month-select/month-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    EditJournalEntryDialogComponent
  ],
  imports: [
    NumberInputModule,
    AccountsSelectModule,
    CostCentersSelectModule,
    MonthSelectModule,
    SharedModule
  ],
  exports: [
    EditJournalEntryDialogComponent
  ]
})
export class EditJournalEntryDialogModule {
}
