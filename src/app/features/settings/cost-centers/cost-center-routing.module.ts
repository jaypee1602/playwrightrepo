import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { CostCentersComponent } from '@app/features/settings/cost-centers/cost-centers.component';
import { CostCenter1Component } from '@app/features/settings/cost-centers/cost-center-1/cost-center-1.component';
import { CostCenter2Component } from '@app/features/settings/cost-centers/cost-center-2/cost-center-2.component';

const routes: Routes = [
  {
    path: '',
    component: CostCentersComponent,
    children: [
      {
        path: routesList.costCenter1,
        component: CostCenter1Component,
        data: { titleKey: 'navigation.costCenters' },
      },
      {
        path: routesList.costCenter2,
        component: CostCenter2Component,
        data: { titleKey: 'navigation.costCenters' },
      },
      {
        path: '',
        redirectTo: routesList.costCenter1,
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CostCenterRoutingModule {}
