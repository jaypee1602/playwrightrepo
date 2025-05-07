import { NgModule } from '@angular/core';
import { DateTypesModule } from '@app/shared/components/date-types/date-types.module';
import { PositionsGridModule } from '@app/shared/components/positions-grid/positions-grid.module';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { BookingReviewGridComponent } from './booking-review-grid/booking-review-grid.component';
import { BookingsReviewFilterComponent } from './bookings-review-filter/bookings-review-filter.component';
import { BookingsReviewComponent } from './bookings-review.component';
import { EditBookingDialogModule } from './edit-booking-dialog/edit-booking-dialog.module';

@NgModule({
  declarations: [BookingsReviewComponent, BookingsReviewFilterComponent, BookingReviewGridComponent],
  imports: [
    SharedModule,
    RefObjectSelectModule,
    PositionsGridModule,
    DateTypesModule,
    TealUIModule,
    EditBookingDialogModule,
  ],
  exports: [BookingsReviewComponent, BookingsReviewFilterComponent, BookingReviewGridComponent],
})
export class BookingsReviewModule {}
