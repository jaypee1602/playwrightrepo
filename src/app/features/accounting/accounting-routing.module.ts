import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from '@app/core/guards/auth.guard';
import { ManualBookingComponent } from './manualBooking/manualBooking.component';
import { BuhaReviewComponent } from './buha-review/buha-review.component';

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
