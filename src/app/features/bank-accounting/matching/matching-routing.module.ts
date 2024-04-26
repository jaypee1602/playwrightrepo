import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { CustomTitleResolver } from '@app/shared/resolvers/custom-title.resolver';
import { MatchedResolver } from './matched/matched.resolver';
import { MatchedComponent } from './matched/matched.component';
import { MatchingComponent } from './matching.component';
import { NotMatchedComponent } from './not-matched/not-matched.component';
import { TransactionAssignComponent } from './transaction-assign/transaction-assign.component';
import { TransactionAssignResolver } from './transaction-assign/transaction-assign.resolver';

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
        resolve: {
          matched: MatchedResolver,
        },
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
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MatchingRoutingModule {}
