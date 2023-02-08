import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MatchedComponent } from './matched/matched.component';
import { MatchingComponent } from './matching.component';
import { MatchingResolver } from './matching.resolver';
import { NotMatchedComponent } from './not-matched/not-matched.component';

const routes: Routes = [
  {
    path: '',
    component: MatchingComponent,
    resolve: {
      matching: MatchingResolver,
    },
    children: [
      {
        path: 'not-matched',
        component: NotMatchedComponent,
      },
      {
        path: 'matched',
        component: MatchedComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MatchingRoutingModule {}
