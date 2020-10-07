import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BookingsReviewComponent} from './bookings-review.component';
import {BookingReviewGridComponent} from './booking-review-grid/booking-review-grid.component';
import {MatButtonModule, MatChipsModule, MatIconModule, MatProgressSpinnerModule, MatTableModule} from '@angular/material';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {EditJournalEntryDialogComponent} from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';
import {DateTypesModule} from '@app/components/date-types/date-types.module';

@NgModule({
  declarations: [
    BookingsReviewComponent,
    BookingReviewGridComponent
  ],
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DateTypesModule,
    MatChipsModule
  ],
  entryComponents: [
    EditJournalEntryDialogComponent
  ],
  exports: [
    BookingsReviewComponent,
    BookingReviewGridComponent
  ]
})
export class BookingsReviewModule {
}
