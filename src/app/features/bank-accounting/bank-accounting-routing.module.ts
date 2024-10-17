import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { CashBooksComponent } from '@app/features/bank-accounting/cash-books/cash-books.component';
import { PaymentsComponent } from '@app/features/bank-accounting/payments/payments.component';
import { PayInfoUnitComponent } from './pay-info-unit/pay-info-unit.component';
import { CashBookDetailsComponent } from './cash-books/cash-book-details/cash-book-details.component';
import { TransactionsContainer } from './transactions/transactions.container';

const routes: Routes = [
  {
    path: '',
    canActivate: [],
    children: [
      {
        path: routesList.transactions,
        component: TransactionsContainer,
        data: { titleKey: 'navigation.transactions' },
      },
      {
        path: routesList.matching,
        loadChildren: async () => (await import('./matching/matching.module')).MatchingModule,
      },
      {
        path: routesList.depot,
        loadComponent: () => import('./depot/depot.component').then((m) => m.DepotComponent),
      },
      {
        path: routesList.payInfoUnit,
        component: PayInfoUnitComponent,
        data: { titleKey: 'navigation.payInfoUnit' },
      },
      {
        path: routesList.cashBooks,
        component: CashBooksComponent,
        data: { titleKey: 'navigation.cashBooks' },
      },
      {
        path: routesList.payments,
        component: PaymentsComponent,
        canDeactivate: ['canDeactivatePayments'],
        data: { titleKey: 'navigation.payments' },
      },
      {
        path: routesList.cashBookDetails,
        component: CashBookDetailsComponent,
      },
      {
        path: routesList.reporting,
        loadComponent: () => import('./reporting/reporting.component').then((m) => m.ReportingComponent),
        data: { titleKey: 'navigation.reporting' },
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
export class BankAccountingRoutingModule {}
