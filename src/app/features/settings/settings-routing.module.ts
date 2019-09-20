import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuthGuard} from '@app/core/guards/auth.guard';
import {RefObjectsComponent} from './refObjects/refObjects.components';
import {PartnersComponent} from './partners/partners.component';
import {PaymentsComponent} from './payments/payments.component';
import {UsersComponent} from './users/users.component';
import {routesList} from '@app/constants';

const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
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
        path: routesList.payments,
        component: PaymentsComponent
      },
      {
        path: routesList.users,
        component: UsersComponent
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
