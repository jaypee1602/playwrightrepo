import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/constants';
import { MatchedResolver } from './matched/matched.resolver';
import { MatchedComponent } from './matched/matched.component';
import { MatchingComponent } from './matching.component';
import { NotMatchedResolver } from './not-matched.resolver';
import { NotMatchedComponent } from './not-matched/not-matched.component';
import { TransactionAssignComponent } from './transaction-assign/transaction-assign.component';
import { TransactionAssignResolver } from './transaction-assign/transaction-assign.resolver';

const routes: Routes = [
  {
    path: '',
    component: MatchingComponent,
    children: [
      {
        path: routesList.notMatched,
        component: NotMatchedComponent,
        resolve: {
          notMatched: NotMatchedResolver,
        },
      },
      {
        path: routesList.matched,
        component: MatchedComponent,
        resolve: {
          matched: MatchedResolver,
        },
      },
      {
        path: routesList.transactionAssign,
        component: TransactionAssignComponent,
        resolve: {
          notMatched: TransactionAssignResolver,
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MatchingRoutingModule {}
