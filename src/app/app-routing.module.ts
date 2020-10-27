import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { routesList } from './constants';
import { AuthGuard } from './core/guards/auth.guard';
import { InitGuard } from '@app/core/guards/init.guard';
import { LoggedInGuard } from '@app/core/guards/loggedInGuard.guard';
import { NavigationComponent } from '@app/components/navigation/navigation.component';
import { UnifiedProcessViewComponent } from './features/unifiedProcessView/unifiedProcessView.component';
import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DocumentsComponent } from './features/documents/documents.component';

const routes: Routes = [
  {
    path: routesList.login,
    canActivate: [LoggedInGuard],
    component: LoginComponent
  },
  {
    path: '',
    canActivate: [],
    // canActivate: [AuthGuard, InitGuard],
    component: NavigationComponent,
    children: [
      {
        path: '',
        redirectTo: routesList.dashboard,
        pathMatch: 'full'
      },
      {
        path: routesList.dashboard,
        component: DashboardComponent
      },
      {
        path: routesList.documents,
        component: DocumentsComponent
      },
      {
        path: routesList.unifiedProcessView,
        component: UnifiedProcessViewComponent,
        canDeactivate: ['canDeactivateUPV']
      },
      {
        path: routesList.settings,
        loadChildren: './features/settings/settings.module#SettingsModule'
      },
      {
        path: routesList.accounting,
        loadChildren: './features/accounting/accounting.module#AccountingModule'
      },
      {
        path: routesList.bankAccounting,
        loadChildren: './features/bank-accounting/bank-accounting.module#BankAccountingModule'
      }
    ]
  },
  {path: '**', redirectTo: routesList.login}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  providers: [
    {
      provide: 'canDeactivateUPV',
      useValue: (component: UnifiedProcessViewComponent) => component.confirmRedirect()
    }
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
