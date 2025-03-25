import { NgModule } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { JournalEntriesExportModule } from './journal-entries-export/journal-entries-export.module';
import { AccountingRoutingModule } from './accounting-routing.module';
import { ManualBookingModule } from './manual-booking/manual-booking.module';
import { BuhaReviewModule } from './buha-review/buha-review.module';
import { BookingsReviewModule } from './bookings-review/bookings-review.module';
import { ImportDatevModule } from './import-datev/import-datev.module';
import { AccountSheetsModule } from './account-sheets/account-sheets.module';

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
