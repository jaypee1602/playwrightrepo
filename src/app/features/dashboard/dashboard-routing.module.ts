import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { DashboardGeneralComponent } from './dashboard-general/dashboard-general.component';
import { DasboardGeneralResolver } from './dashboard-general/dashboard-general.resolver';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';

import { DashboardRefObjectComponent as LDashboardRefObjectComponent } from './temp/dashboard-ref-object.component';

import { DasboardRefObjectResolver } from './dashboard-ref-object/dashboard-ref-object.resolver';
import { DashboardComponent } from './dashboard.component';
import { FinancialAssetsWrapperComponent } from './temp/financial-assets-wrapper/financial-assets-wrapper.component';
import { DashboardRefObjectDeactivateGuard } from './temp/dashboard-ref-object.deactivate.guard';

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
        resolve: { data: DasboardRefObjectResolver },
      },
      // {
      //   path: ':id',
      //   component: LDashboardRefObjectComponent,
      //   canDeactivate: [DashboardRefObjectDeactivateGuard],
      //   resolve: { data: DasboardRefObjectResolver },
      // },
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
export class DashboardRoutingModule { }
