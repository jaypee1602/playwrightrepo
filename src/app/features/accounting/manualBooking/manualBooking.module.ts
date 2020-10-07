import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManualBookingComponent } from './manualBooking.component';
import { JournalEntriesGridComponent } from './journal-entries-grid/journalEntries-grid.component';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';
import {
  MatButtonModule,
  MatCardModule,
  MatChipsModule,
  MatIconModule,
  MatInputModule,
  MatSelectModule,
  MatTableModule
} from '@angular/material';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';
import { DateTypesModule } from '@app/components/date-types/date-types.module';

@NgModule({
  declarations: [
    ManualBookingComponent,
    JournalEntriesGridComponent
  ],
  imports: [
    CommonModule,
    RefObjectSelectModule,
    ManualBookingFormModule,
    MatIconModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    PositionsGridModule,
    DateTypesModule,
    MatChipsModule
  ]
})
export class ManualBookingModule { }
