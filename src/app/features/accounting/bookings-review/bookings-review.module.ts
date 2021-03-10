import {NgModule} from '@angular/core';
import {BookingsReviewComponent} from './bookings-review.component';
import {BookingReviewGridComponent} from './booking-review-grid/booking-review-grid.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {DateTypesModule} from '@app/components/date-types/date-types.module';
import {SharedModule} from '@app/shared/shared.module';
import {EditJournalEntryDialogModule} from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.module';

@NgModule({
  declarations: [
    BookingsReviewComponent,
    BookingReviewGridComponent
  ],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DateTypesModule,
    EditJournalEntryDialogModule
  ],
  exports: [
    BookingsReviewComponent,
    BookingReviewGridComponent
  ]
})
export class BookingsReviewModule {
}
