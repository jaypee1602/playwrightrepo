import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ImportDatevComponent } from '@app/features/accounting/import-datev/import-datev.component';
import { routesList } from '@app/shared/constants';
import { InfoUnitDeactivateGuard } from '@app/shared/guards/info-unit.deactivate.guard';
import { InformationUnitResolver } from '@app/shared/resolvers/informationUnit.resolver';
import { AccountSheetsDialogComponent } from './account-sheets/account-sheets-dialog/account-sheets-dialog.component';
import { AccountSheetsComponent } from './account-sheets/account-sheets.component';
import { BookingsReviewComponent } from './bookings-review/bookings-review.component';
import { BuhaReviewComponent } from './buha-review/buha-review.component';
import { JournalEntriesExportComponent } from './journal-entries-export/journal-entries-export.component';
import { ManualBookingComponent } from './manual-booking/manual-booking.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.manualBooking,
        component: ManualBookingComponent,
        data: { titleKey: 'navigation.manualBooking' },
      },
      {
        path: `${routesList.susa}/:accountType`,
        component: BuhaReviewComponent,
        data: { titleKey: 'navigation.buhaReview' },
      },
      {
        path: routesList.susa,
        pathMatch: 'full',
        redirectTo: `${routesList.susa}/${routesList.susa}`,
      },
      {
        path: routesList.accountSheets,
        component: AccountSheetsComponent,
        data: { titleKey: 'navigation.accountSheets' },
        children: [
          {
            path: 'bookings/:id',
            outlet: 'modal',
            component: AccountSheetsDialogComponent,
          },
        ],
      },
      {
        path: routesList.bookingsReview,
        component: BookingsReviewComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
        resolve: {
          informationUnit: InformationUnitResolver,
        },
        data: { titleKey: 'navigation.bookingsReview' },
      },
      {
        path: routesList.journalEntriesExport,
        component: JournalEntriesExportComponent,
        data: { titleKey: 'navigation.journalEntriesExport' },
      },
      {
        path: routesList.importDatev,
        component: ImportDatevComponent,
        data: { titleKey: 'navigation.importDatev' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AccountingRoutingModule {}
