import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {AuthGuard} from '@app/core/guards/auth.guard';
import {MatchingComponent} from './matching/matching.component';
import {PayInfoUnitComponent} from './pay-info-unit/pay-info-unit.component';
import {CashBooksComponent} from './cash-books/cash-books.component';
import {CashBookDetailsComponent} from './cash-book-details/cash-book-details.component';
import {BankAccountPaymentsComponent} from './bank-account-payments/bank-account-payments.component';
import {routesList} from '@app/constants';
import {TransactionsContainer} from './transactions/transactions.container';

const routes: Routes = [
  {
    path: '',
    // canActivate: [AuthGuard],
    children: [
      {
        path: routesList.transactions,
        component: TransactionsContainer
      },
      {
        path: routesList.matching,
        component: MatchingComponent
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent
      },
      {
        path: routesList.cashBooks,
        component: CashBooksComponent
      },
      {
        path: routesList.bankAccountPayments,
        component: BankAccountPaymentsComponent
      },
      {
        path: routesList.cashBookDetails,
        component: CashBookDetailsComponent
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
