import { JournalEntriesExportComponent } from './journal-entries-export/journal-entries-export.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from '@app/core/guards/auth.guard';
import { ManualBookingComponent } from './manualBooking/manualBooking.component';
import { BuhaReviewComponent } from './buha-review/buha-review.component';
import { BookingsReviewComponent } from './bookings-review/bookings-review.component';
import { routesList } from '@app/constants';

const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      {
        path: routesList.manualBooking,
        component: ManualBookingComponent
      },
      {
        path: routesList.buhaReview,
        component: BuhaReviewComponent
      },
      {
        path: routesList.bookingsReview,
        component: BookingsReviewComponent
      },
      {
        path: routesList.journalEntriesExport,
        component: JournalEntriesExportComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountingRoutingModule {
}
