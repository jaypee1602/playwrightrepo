import { NgModule } from '@angular/core';
import { JournalEntryPositionsSidesComponent } from './journal-entry-positions-sides.component';
import { JournalEntryPositionsListModule } from '../journal-entry-positions-list/journal-entry-positions-list.module';
import { SharedModule } from '@app/shared/shared.module';


@NgModule({
  declarations: [
    JournalEntryPositionsSidesComponent
  ],
  imports: [
    JournalEntryPositionsListModule,
    SharedModule.forRoot()
  ],
  exports: [
    JournalEntryPositionsSidesComponent
  ]
})
export class JournalEntryPositionsSidesModule { }
