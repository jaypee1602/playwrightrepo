import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BookingsReviewComponent} from './bookings-review.component';
import {BookingReviewGridComponent} from './booking-review-grid/booking-review-grid.component';
import {
  MatButtonModule,
  MatChipsModule,
  MatDatepickerModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {DirectivesModule} from '@app/core/directives/directives.module';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {EditJournalEntryDialogComponent} from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';

@NgModule({
  declarations: [
    BookingsReviewComponent,
    BookingReviewGridComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatChipsModule,
    MatDatepickerModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DirectivesModule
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
