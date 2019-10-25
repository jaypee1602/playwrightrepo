import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManualBookingComponent } from './manualBooking.component';
import { JournalEntriesGridComponent } from './journal-entries-grid/journalEntries-grid.component';
import { PositionsGridComponent } from './positions-grid/positions-grid.component';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { ManualBookingFormModule } from '@app/components/forms/manual-booking-form/manual-booking-form.module';
import { MatIconModule, MatTableModule, MatCardModule, MatButtonModule } from '@angular/material';

@NgModule({
  declarations: [
    ManualBookingComponent,
    JournalEntriesGridComponent,
    PositionsGridComponent
  ],
  imports: [
    CommonModule,
    RefObjectSelectModule,
    ManualBookingFormModule,
    MatIconModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule
  ]
})
export class ManualBookingModule { }
