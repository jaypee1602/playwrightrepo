import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { PositionsGridModule } from '@app/shared/components/positions-grid/positions-grid.module';
import { JournalEntriesGridComponent } from './journalEntries-grid.component';

@NgModule({
  declarations: [JournalEntriesGridComponent],
  imports: [SharedModule, PositionsGridModule],
  exports: [JournalEntriesGridComponent],
})
export class JournalEntriesGridModule {}
