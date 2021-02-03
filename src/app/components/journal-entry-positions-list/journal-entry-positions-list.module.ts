import { NgModule } from '@angular/core';
import { JournalEntryPositionsListComponent } from './journal-entry-positions-list.component';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    JournalEntryPositionsListComponent
  ],
  imports: [
    NumberInputModule,
    SharedModule
  ],
  exports: [
    JournalEntryPositionsListComponent
  ]
})
export class JournalEntryPositionsListModule { }
