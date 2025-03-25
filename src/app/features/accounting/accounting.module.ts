import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AccountSheetsModule } from './account-sheets/account-sheets.module';
import { AccountingRoutingModule } from './accounting-routing.module';
import { BookingsReviewModule } from './bookings-review/bookings-review.module';
import { BuhaReviewModule } from './buha-review/buha-review.module';
import { ImportDatevModule } from './import-datev/import-datev.module';
import { JournalEntriesExportModule } from './journal-entries-export/journal-entries-export.module';
import { ManualBookingModule } from './manual-booking/manual-booking.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    AccountingRoutingModule,
    ManualBookingModule,
    BuhaReviewModule,
    BookingsReviewModule,
    JournalEntriesExportModule,
    ImportDatevModule,
    AccountSheetsModule,
  ],
})
export class AccountingModule {}
