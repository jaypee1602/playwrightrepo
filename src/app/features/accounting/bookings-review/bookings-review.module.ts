import {NgModule} from '@angular/core';
import {BookingsReviewComponent} from './bookings-review.component';
import {BookingReviewGridComponent} from './booking-review-grid/booking-review-grid.component';
import {RefObjectSelectModule} from '@app/components/ref-object-select/ref-object-select.module';
import {PositionsGridModule} from '@app/components/positions-grid/positions-grid.module';
import {EditJournalEntryDialogComponent} from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';
import {DateTypesModule} from '@app/components/date-types/date-types.module';
import { SharedModule } from '@app/shared/shared.module';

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
