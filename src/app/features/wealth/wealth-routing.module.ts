import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.reporting,
        loadComponent: () => import('./reporting/reporting.component').then((m) => m.ReportingComponent),
        data: { titleKey: 'navigation.reporting' },
      },
      {
        path: routesList.financialAssets,
        loadChildren: () =>
          import('./financial-assets/financial-assets.module').then((m) => m.FinancialAssetsModule),
      },
      {
        path: routesList.depot,
        loadComponent: () => import('./depot/depot.component').then((m) => m.DepotComponent),
        data: { titleKey: 'navigation.depot' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class WealthRoutingModule {}
