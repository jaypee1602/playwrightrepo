import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { CashBooksComponent } from '@app/features/bank-accounting/cash-books/cash-books.component';
import { PaymentsComponent } from '@app/features/bank-accounting/payments/payments.component';
import { PayInfoUnitComponent } from './pay-info-unit/pay-info-unit.component';
import { CashBookDetailsComponent } from './cash-books/cash-book-details/cash-book-details.component';
import { TransactionsContainer } from './transactions/transactions.container';
import { CustomTitleResolver } from '@app/shared/resolvers/custom-title.resolver';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.transactions,
        component: TransactionsContainer,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.transactions' },
      },
      {
        path: routesList.matching,
        loadChildren: async () => (await import('./matching/matching.module')).MatchingModule,
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.payInfoUnit' },
      },
      {
        path: routesList.cashBooks,
        component: CashBooksComponent,
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.cashBooks' },
      },
      {
        path: routesList.payments,
        component: PaymentsComponent,
        canDeactivate: ['canDeactivatePayments'],
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.payments' },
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
  providers: [
    {
      provide: 'canDeactivatePayments',
      useValue: (component: PaymentsComponent) => component.confirmRedirect(),
    },
  ],
})
export class BankAccountingRoutingModule { }
