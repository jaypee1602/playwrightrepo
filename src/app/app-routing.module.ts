import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from './constants';
import { AuthGuard } from './core/guards/auth.guard';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/login/login.component';
import { InboxComponent } from './features/inbox/inbox.component';
import { UnifiedProcessViewComponent } from './features/unifiedProcessView/unifiedProcessView.component';

const routes: Routes = [
  {
    path: routesList.home,
    component: HomeComponent,
    canActivate: [AuthGuard]
  },
  {
    path: routesList.inbox,
    component: InboxComponent,
    canActivate: [AuthGuard]
  },
  {
    path: routesList.unifiedProcessView,
    component: UnifiedProcessViewComponent,
    canActivate: [AuthGuard]
  },
  {
    path: routesList.login,
    component: LoginComponent
  },

  // otherwise redirect to home
  { path: '**', redirectTo: routesList.login }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
