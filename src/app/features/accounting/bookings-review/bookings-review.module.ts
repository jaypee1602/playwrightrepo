import { NgModule } from '@angular/core';
import { PositionsGridModule } from '@app/components/positions-grid/positions-grid.module';
import { SharedModule } from '@app/shared/shared.module';
import { EditJournalEntryDialogModule } from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.module';
import { TealUIModule } from '@teal-ui';
import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { BookingReviewGridComponent } from './booking-review-grid/booking-review-grid.component';
import { BookingsReviewComponent } from './bookings-review.component';
import { BookingsReviewFilterComponent } from './bookings-review-filter/bookings-review-filter.component';
import { BookingReviewGridTestComponent } from './booking-review-grid-test/booking-review-grid-test.component';
import { EditBookingDialogModule } from './edit-booking-dialog/edit-booking-dialog.module';
// eslint-disable-next-line max-len
import { InformationUnitEditDialogComponent } from './edit-booking-dialog/information-unit-edit-dialog/information-unit-edit-dialog.component';

@NgModule({
  declarations: [
    BookingsReviewComponent,
    BookingReviewGridComponent,
    BookingsReviewFilterComponent,
    BookingReviewGridTestComponent,
    InformationUnitEditDialogComponent,
  ],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DateTypesModule,
    EditJournalEntryDialogModule,
    TealUIModule,
    EditBookingDialogModule,
  ],
  exports: [
    BookingsReviewComponent,
    BookingReviewGridComponent,
    BookingsReviewFilterComponent,
    BookingReviewGridTestComponent,
    InformationUnitEditDialogComponent,
  ],
})
export class BookingsReviewModule {}
