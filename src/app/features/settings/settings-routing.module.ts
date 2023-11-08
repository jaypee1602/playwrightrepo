import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { AdminGuard } from '@app/shared/guards';
import { CostCentersComponent } from './cost-centers/cost-centers.component';
import { PartnersComponent } from './partners/partners.component';
import { RefObjectsComponent } from './refObjects/refObjects.components';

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
        canActivate: [AdminGuard],
        path: routesList.permissions,
        loadChildren: () =>
          import('./users-permissions/users-permissions.module').then((m) => m.UsersPermissionsModule),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SettingsRoutingModule {}
