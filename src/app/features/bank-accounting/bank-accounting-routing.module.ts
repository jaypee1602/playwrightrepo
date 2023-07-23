import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { PayInfoUnitComponent } from './pay-info-unit/pay-info-unit.component';
import { CashBookDetailsComponent } from './cash-book-details/cash-book-details.component';
import { TransactionsContainer } from './transactions/transactions.container';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.transactions,
        component: TransactionsContainer,
      },
      {
        path: routesList.matching,
        loadChildren: async () => (await import('./matching/matching.module')).MatchingModule,
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent,
      },
      {
        path: routesList.cashBookDetails,
        component: CashBookDetailsComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BankAccountingRoutingModule {}
