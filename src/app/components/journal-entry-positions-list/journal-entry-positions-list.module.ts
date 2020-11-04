import { NgModule } from '@angular/core';
import { JournalEntryPositionsListComponent } from './journal-entry-positions-list.component';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { AccountsSelectModule } from '../accounts-select/accounts-select.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    JournalEntryPositionsListComponent
  ],
  imports: [
    NumberInputModule,
    AccountsSelectModule,
    SharedModule
  ],
  exports: [
    JournalEntryPositionsListComponent
  ]
})
export class JournalEntryPositionsListModule { }
