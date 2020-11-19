import { SharedModule } from '@app/shared/shared.module';
import { NgModule } from '@angular/core';
import { JournalEntriesGridComponent } from './journalEntries-grid.component';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';

@NgModule({
  declarations: [
    JournalEntriesGridComponent
  ],
  imports: [
    SharedModule,
    PositionsGridModule
  ],
  exports: [JournalEntriesGridComponent]
})
export class JournalEntriesGridModule { }
