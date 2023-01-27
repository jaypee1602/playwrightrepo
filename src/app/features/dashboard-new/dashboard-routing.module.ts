import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { DashboardGeneralComponent } from './dashboard-general/dashboard-general.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';
import { DasboardGeneralResolver } from './dashboard-general/dashboard-general.resolver';
import { DasboardRefObjectResolver } from './dashboard-ref-object/dashboard-ref-object.resolver';
import { DashboardRefObjectDeactivateGuard } from './dashboard-ref-object/dashboard-ref-object.deactivate.guard';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: '',
        component: DashboardGeneralComponent,
        resolve: { data: DasboardGeneralResolver },
      },
      {
        path: ':id',
        component: DashboardRefObjectComponent,
        canDeactivate: [DashboardRefObjectDeactivateGuard],
        resolve: { data: DasboardRefObjectResolver },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
