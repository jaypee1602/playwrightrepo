import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { ImportDatevComponent } from '@app/features/accounting/import-datev/import-datev.component';
import { InformationUnitResolver } from '@app/shared/resolvers/informationUnit.resolver';
import { InfoUnitDeactivateGuard } from '@app/shared/guards/info-unit.deactivate.guard';
import { JournalEntriesExportComponent } from './journal-entries-export/journal-entries-export.component';
import { ManualBookingComponent } from './manual-booking/manual-booking.component';
import { BuhaReviewComponent } from './buha-review/buha-review.component';
import { BookingsReviewComponent } from './bookings-review/bookings-review.component';
import { CustomTitleResolver } from '@app/shared/resolvers/custom-title.resolver';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.manualBooking,
        component: ManualBookingComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.manualBooking' },
      },
      {
        path: routesList.susa,
        component: BuhaReviewComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.susa' },
      },
      {
        path: routesList.bookingsReview,
        component: BookingsReviewComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
        resolve: {
          informationUnit: InformationUnitResolver,
        },
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.bookingsReview' },
      },
      {
        path: routesList.journalEntriesExport,
        component: JournalEntriesExportComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.journalEntriesExport' },
      },
      {
        path: routesList.importDatev,
        component: ImportDatevComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.importDatev' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountingRoutingModule { }
