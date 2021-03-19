import { NgModule } from '@angular/core';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { SharedModule } from '@app/shared/shared.module';
import { JournalEntryPositionsListComponent } from './journal-entry-positions-list.component';

@NgModule({
  declarations: [JournalEntryPositionsListComponent],
  imports: [NumberInputModule, SharedModule],
  exports: [JournalEntryPositionsListComponent],
})
export class JournalEntryPositionsListModule {}
