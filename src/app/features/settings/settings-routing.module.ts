import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminGuard } from '@app/shared/guards';
import { routesList } from '@app/shared/constants';
import { RefObjectsComponent } from './refObjects/refObjects.components';
import { PartnersComponent } from './partners/partners.component';
import { PaymentsComponent } from './payments/payments.component';
import { UsersRightsComponent } from './users-rights/users-rights.component';
import { UsersComponent } from './users/users.component';
import { CostCentersComponent } from './cost-centers/cost-centers.component';
import { CashBooksComponent } from './cash-books/cash-books.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.refObjects,
        component: RefObjectsComponent,
      },
      {
        path: routesList.partners,
        component: PartnersComponent,
      },
      {
        path: routesList.costCenters,
        component: CostCentersComponent,
      },
      {
        path: routesList.payments,
        component: PaymentsComponent,
        canDeactivate: ['canDeactivatePayments'],
      },
      {
        path: routesList.users,
        component: UsersComponent,
      },
      {
        path: routesList.cashBooks,
        component: CashBooksComponent,
      },
      {
        canActivate: [AdminGuard],
        path: routesList.usersRights,
        component: UsersRightsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [
    {
      provide: 'canDeactivatePayments',
      useValue: (component: PaymentsComponent) => component.confirmRedirect(),
    },
  ],
})
export class SettingsRoutingModule {}
