import { NgModule } from '@angular/core';
import { RefObjectSelectModule } from '@app/components/ref-object-select/ref-object-select.module';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';
import { DateTypesModule } from '@app/components/date-types/date-types.module';
import { SharedModule } from '@app/shared/shared.module';
import { EditJournalEntryDialogModule } from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.module';
import { TealUIModule } from '@teal-ui';
import { BookingReviewGridComponent } from './booking-review-grid/booking-review-grid.component';
import { BookingsReviewComponent } from './bookings-review.component';

@NgModule({
  declarations: [BookingsReviewComponent, BookingReviewGridComponent],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DateTypesModule,
    EditJournalEntryDialogModule,
    TealUIModule,
  ],
  exports: [BookingsReviewComponent, BookingReviewGridComponent],
})
export class BookingsReviewModule {}
