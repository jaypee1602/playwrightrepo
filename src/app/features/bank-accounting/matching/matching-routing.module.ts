import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { MatchedComponent } from './matched/matched.component';
import { MatchingComponent } from './matching.component';
import { NotMatchedComponent } from './not-matched/not-matched.component';
import { ProposedMatchingComponent } from './proposed-matching/proposed-matching.component';
import { TransactionAssignComponent } from './transaction-assign/transaction-assign.component';
import { TransactionAssignResolver } from './transaction-assign/transaction-assign.resolver';
import { DocumentAssignComponent } from '@app/features/bank-accounting/matching/document-assign/document-assign.component';

const routes: Routes = [
  {
    path: '',
    component: MatchingComponent,
    data: { titleKey: 'navigation.matching' },
    children: [
      {
        path: routesList.notMatched,
        component: NotMatchedComponent,
        data: { titleKey: 'navigation.matching' },
      },
      {
        path: routesList.matched,
        component: MatchedComponent,
        data: { titleKey: 'navigation.matching' },
      },
      {
        path: routesList.matchingSuggestions,
        component: ProposedMatchingComponent,
        data: { titleKey: 'navigation.matching' },
      },
      {
        path: routesList.transactionAssign,
        component: TransactionAssignComponent,
        resolve: {
          notMatched: TransactionAssignResolver,
        },
        data: { titleKey: 'navigation.matching' },
      },
      {
        path: routesList.documentAssign,
        component: DocumentAssignComponent,
        data: { titleKey: 'navigation.matching' },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MatchingRoutingModule {}
