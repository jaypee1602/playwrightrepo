import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FinancialAssetsComponent } from './financial-assets.component';

const routes: Routes = [
  {
    path: '',
    component: FinancialAssetsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FinancialAssetsRoutingModule {}
