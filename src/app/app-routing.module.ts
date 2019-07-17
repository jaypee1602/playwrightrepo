import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from './constants';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/login/login.component';
import { InboxComponent } from './features/inbox/inbox.component';
import { UnifiedProcessViewComponent } from './features/unifiedProcessView/unifiedProcessView.component';
import { NavigationComponent } from '@app/components/navigation/navigation.component';

const routes: Routes = [
  {
    path: routesList.login,
    component: LoginComponent
  },
  {
    path: '',
    canActivate: [AuthGuard],
    component: NavigationComponent,
    children: [
      {
        path: '',
        redirectTo: routesList.unifiedProcessView,
        pathMatch: 'full'
      },
      {
        path: routesList.inbox,
        component: InboxComponent
      },
      {
        path: routesList.unifiedProcessView,
        component: UnifiedProcessViewComponent
      },
    ]
  },
  { path: '**', redirectTo: routesList.login }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
