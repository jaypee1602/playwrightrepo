import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuthGuard} from '@app/core/guards/auth.guard';
import {AdminGuard} from '@app/core/guards/admin.guard';
import {routesList} from '@app/constants';
import {RefObjectsComponent} from './refObjects/refObjects.components';
import {PartnersComponent} from './partners/partners.component';
import {PaymentsComponent} from './payments/payments.component';
import {UsersRightsComponent} from './users-rights/users-rights.component';
import {UsersComponent} from './users/users.component';
import {CostCentersComponent} from './cost-centers/cost-centers.component';

const routes: Routes = [
  {
    path: '',
    // canActivate: [AuthGuard],
    children: [
      {
        path: routesList.refObjects,
        component: RefObjectsComponent
      },
      {
        path: routesList.partners,
        component: PartnersComponent
      },
      {
        path: routesList.costCenters,
        component: CostCentersComponent
      },
      {
        path: routesList.payments,
        component: PaymentsComponent
      },
      {
        path: routesList.users,
        component: UsersComponent
      },
      {
        canActivate: [AdminGuard],
        path: routesList.usersRights,
        component: UsersRightsComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule {
}
