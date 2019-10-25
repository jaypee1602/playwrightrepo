import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuthGuard} from '@app/core/guards/auth.guard';
import {TransactionsComponent} from './transactions/transactions.component';
import {MatchingComponent} from './matching/matching.component';
import {PayInfoUnitComponent} from './pay-info-unit/pay-info-unit.component';
import {routesList} from '@app/constants';

const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      {
        path: routesList.transactions,
        component: TransactionsComponent
      },
      {
        path: routesList.matching,
        component: MatchingComponent
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BankAccountingRoutingModule {
}
