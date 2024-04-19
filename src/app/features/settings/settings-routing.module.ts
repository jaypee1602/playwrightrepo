import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { AdminGuard } from '@app/shared/guards';
import { PartnersComponent } from './partners/partners.component';
import { RefObjectsComponent } from './refObjects/refObjects.components';
import { CustomTitleResolver } from '@app/shared/resolvers/custom-title.resolver';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.refObjects,
        component: RefObjectsComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.refObjects' },
      },
      {
        path: routesList.partners,
        component: PartnersComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.partners' },
      },
      {
        path: routesList.costCenters,
        loadChildren: () => import('./cost-centers/cost-centers.module').then((m) => m.CostCentersModule),
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.costCenters' },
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
export class SettingsRoutingModule { }
