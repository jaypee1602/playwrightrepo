import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { routesList } from '@app/shared/constants';
import { DashboardGeneralComponent } from './dashboard-general/dashboard-general.component';
import { DasboardGeneralResolver } from './dashboard-general/dashboard-general.resolver';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';
import { DashboardRefObjectDeactivateGuard } from './dashboard-ref-object/dashboard-ref-object.deactivate.guard';
import { DasboardRefObjectResolver } from './dashboard-ref-object/dashboard-ref-object.resolver';
import { FinancialAssetsWrapperComponent } from './dashboard-ref-object/financial-assets-wrapper/financial-assets-wrapper.component';
import { DashboardComponent } from './dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: `:id/${routesList.financialAssets}`,
        component: FinancialAssetsWrapperComponent,
      },
      {
        path: ':id',
        component: DashboardRefObjectComponent,
        canDeactivate: [DashboardRefObjectDeactivateGuard],
        resolve: { data: DasboardRefObjectResolver },
      },
      {
        path: '',
        component: DashboardGeneralComponent,
        resolve: { data: DasboardGeneralResolver },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
