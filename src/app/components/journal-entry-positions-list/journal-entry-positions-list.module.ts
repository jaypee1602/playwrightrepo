import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JournalEntryPositionsListComponent } from './journal-entry-positions-list.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material';
import { NumberInputModule } from '@app/components/number-input/number-input.module';
import { DirectivesModule } from '@app/core/directives/directives.module';
import { PipesModule } from '@app/core/pipes/pipes.module';
import { AccountsSelectModule } from '../accounts-select/accounts-select.module';

@NgModule({
  declarations: [
    JournalEntryPositionsListComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    NumberInputModule,
    AccountsSelectModule,
    PipesModule,
    DirectivesModule
  ],
  exports: [
    JournalEntryPositionsListComponent
  ]
})
export class JournalEntryPositionsListModule { }
