import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/constants';
import { MatchingComponent } from './matching/matching.component';
import { PayInfoUnitComponent } from './pay-info-unit/pay-info-unit.component';
import { CashBookDetailsComponent } from './cash-book-details/cash-book-details.component';
import { BankAccountPaymentsComponent } from './bank-account-payments/bank-account-payments.component';
import { TransactionsContainer } from './transactions/transactions.container';
import { MatchingResolver } from './matching/matching.resolver';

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
        component: MatchingComponent,
        resolve: {
          matching: MatchingResolver,
        },
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent,
      },
      {
        path: routesList.bankAccountPayments,
        component: BankAccountPaymentsComponent,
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
