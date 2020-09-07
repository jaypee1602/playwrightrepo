import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {AccountingRoutingModule} from './accounting-routing.module';
import {ManualBookingModule} from './manualBooking/manualBooking.module';
import {BuhaReviewModule} from './buha-review/buha-review.module';
import {BookingsReviewModule} from './bookings-review/bookings-review.module';
import {EditJournalEntryDialogModule} from './edit-journal-entry-dialog/edit-journal-entry-dialog.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountingRoutingModule,
    ManualBookingModule,
    BuhaReviewModule,
    BookingsReviewModule,
    EditJournalEntryDialogModule
  ]
})
export class AccountingModule {
}
