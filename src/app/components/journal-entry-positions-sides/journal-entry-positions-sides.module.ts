import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JournalEntryPositionsSidesComponent } from './journal-entry-positions-sides.component';
import { JournalEntryPositionsListModule } from '../journal-entry-positions-list/journal-entry-positions-list.module';

import {
  MatButtonModule,
  MatIconModule,
} from '@angular/material';
import { PipesModule } from '@app/core/pipes/pipes.module';

@NgModule({
  declarations: [
    JournalEntryPositionsSidesComponent
  ],
  imports: [
    CommonModule,
    JournalEntryPositionsListModule,
    MatButtonModule,
    MatIconModule,
    PipesModule
  ],
  exports: [
    JournalEntryPositionsSidesComponent
  ]
})
export class JournalEntryPositionsSidesModule { }
