import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { FinancialAssetsComponent } from './financial-assets.component';

const routes: Routes = [
  {
    path: ':id',
    component: FinancialAssetsComponent,
    data: { titleKey: 'navigation.finAssets' },
  },

  {
    path: '',
    redirectTo: routesList.financialAssetsActive,
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FinancialAssetsRoutingModule {}
