import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DashboardComponent } from './dashboard.component';
import { DashboardGeneralComponent } from './dashboard-general/dashboard-general.component';
import { DashboardRefObjectComponent } from './dashboard-ref-object/dashboard-ref-object.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: '',
        component: DashboardGeneralComponent,
      },
      {
        path: ':id',
        component: DashboardRefObjectComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
