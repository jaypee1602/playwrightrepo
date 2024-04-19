import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { NavigationComponent } from '@app/shared/components/navigation/navigation.component';
import { AuthGuard, InitGuard, TenantGuard } from '@app/shared/guards';
import { LocalTenantGuard } from '@app/shared/guards/local-tenant.guard';
import { routesList } from './shared/constants';
import { UnifiedProcessViewComponent } from './features/unified-process-view/unifiedProcessView.component';
import { DocumentsComponent } from './features/documents/documents.component';
import { TenantsComponent } from './features/tenants/tenants.component';
import { InfoUnitStatusString } from './shared/models';
import { InfoUnitDeactivateGuard } from './shared/guards/info-unit.deactivate.guard';
import { RightsManagementComponent } from './features/settings/users-permissions/rights-management/rights-management.component';
import { CustomTitleResolver } from './shared/resolvers/custom-title.resolver';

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
      {
        path: routesList.dashboard,
        loadChildren: async () => (await import('./features/dashboard/dashboard.module')).DashboardModule,
        canDeactivate: [InfoUnitDeactivateGuard],
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.dashboard' },
      },
      {
        path: `${routesList.documents}/:category`,
        component: DocumentsComponent,
        canDeactivate: [InfoUnitDeactivateGuard],
        title: CustomTitleResolver,
        data: { titleKey: 'navigation.documents' },
      },
      {
        path: routesList.documents,
        pathMatch: 'full',
        redirectTo: `${routesList.documents}/all_categories`,
      },
      {
        path: routesList.unifiedProcessView,
        component: UnifiedProcessViewComponent,
        canDeactivate: ['canDeactivateUPV', InfoUnitDeactivateGuard],
        title: CustomTitleResolver,
        data: {
          infoUnitStatus: { min: InfoUnitStatusString.UPLOADED, max: InfoUnitStatusString.SERVICE_VALIDATED },
          titleKey: 'navigation.upv',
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
      {
        path: routesList.financialAssets,
        loadChildren: () =>
          import('./features/financial-assets/financial-assets.module').then((m) => m.FinancialAssetsModule),
      },
    ],
  },
  {
    path: routesList.tenants,
    canActivate: [LocalTenantGuard],
    component: TenantsComponent,
  },
  { path: '**', redirectTo: routesList.dashboard },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  providers: [
    {
      provide: 'canDeactivateUPV',
      useValue: (component: UnifiedProcessViewComponent) => component.confirmRedirect(),
    },
    {
      provide: 'canDeactivateUsersPermissions',
      useValue: (component: RightsManagementComponent) => component.confirmRedirect(),
    },
  ],
  exports: [RouterModule],
})
export class AppRoutingModule { }
