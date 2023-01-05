import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NavigationComponent } from '@app/components/navigation/navigation.component';
import { routesList } from './constants';
import { AuthGuard, InitGuard, TenantGuard } from './core/guards';
import { UnifiedProcessViewComponent } from './features/unifiedProcessView/unifiedProcessView.component';
// import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DocumentsComponent } from './features/documents/documents.component';
import { TenantsComponent } from './features/tenants/tenants.component';
import { InformationUnitResolver } from './shared/resolvers/informationUnit.resolver';
import { InfoUnitStatusString } from './core/models';
import { InfoUnitDeactivateGuard } from './shared/guards/inofo-unit.deactivate.guard';
import { OldDashboardComponent } from './features/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: '',
    canActivate: [AuthGuard, InitGuard, TenantGuard],
    component: NavigationComponent,
    children: [
      {
        path: '',
        redirectTo: routesList.dashboard,
        pathMatch: 'full',
      },
      // NOTE, THIS IS TEMPORARY, FOR REDESIGN
      {
        path: routesList.oldDashboard,
        component: OldDashboardComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
      },
      {
        path: routesList.dashboard,
        loadChildren: async () => (await import('./features/dashboard-new/dashboard.module')).DashboardModule,
        // component: DashboardComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
      },
      {
        path: routesList.documents,
        component: DocumentsComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
        resolve: { data: InformationUnitResolver },
      },
      {
        path: `${routesList.documents}/:category`,
        component: DocumentsComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
        resolve: { data: InformationUnitResolver },
      },
      {
        path: routesList.unifiedProcessView,
        component: UnifiedProcessViewComponent,
        canDeactivate: ['canDeactivateUPV', InfoUnitDeactivateGuard],
        resolve: { data: InformationUnitResolver },
        data: {
          infoUnitStatus: { min: InfoUnitStatusString.UPLOADED, max: InfoUnitStatusString.SERVICE_VALIDATED },
        },
      },
      {
        path: routesList.settings,
        loadChildren: () => import('./features/settings/settings.module').then((m) => m.SettingsModule),
      },
      {
        path: routesList.accounting,
        loadChildren: () => import('./features/accounting/accounting.module').then((m) => m.AccountingModule),
      },
      {
        path: routesList.bankAccounting,
        loadChildren: () =>
          import('./features/bank-accounting/bank-accounting.module').then((m) => m.BankAccountingModule),
      },
    ],
  },
  {
    path: routesList.tenants,
    component: TenantsComponent,
  },
  { path: '**', redirectTo: routesList.dashboard },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  providers: [
    {
      provide: 'canDeactivateUPV',
      useValue: (component: UnifiedProcessViewComponent) => component.confirmRedirect(),
    },
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
