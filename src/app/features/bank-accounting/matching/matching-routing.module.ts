import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from '@app/constants';
import { MatchedComponent } from './matched/matched.component';
import { MatchingComponent } from './matching.component';
import { MatchingResolver } from './matching.resolver';
import { NotMatchedComponent } from './not-matched/not-matched.component';
import { TransactionAssignComponent } from './transaction-assign/transaction-assign.component';

const routes: Routes = [
  {
    path: '',
    component: MatchingComponent,
    resolve: {
      matching: MatchingResolver,
    },
    children: [
      {
        path: routesList.notMatched,
        component: NotMatchedComponent,
      },
      {
        path: routesList.matched,
        component: MatchedComponent,
      },
      {
        path: routesList.transactionAssign,
        component: TransactionAssignComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MatchingRoutingModule {}
