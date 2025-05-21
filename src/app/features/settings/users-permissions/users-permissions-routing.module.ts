import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { UsersPermissionsDeactivateGuard } from '@app/shared/guards/users-permissions.deactivate.guard';
import { RightsManagementComponent } from './rights-management/rights-management.component';
import { UsersManagementComponent } from './users-management/users-management.component';
import { UsersPermissionsComponent } from './users-permissions.component';

const routes: Routes = [
  {
    path: '',
    component: UsersPermissionsComponent,
    children: [
      {
        path: routesList.usersRights,
        component: UsersManagementComponent,
        data: { titleKey: 'navigation.usersRights' },
      },
      {
        path: routesList.usersRoles,
        component: RightsManagementComponent,
        canDeactivate: ['canDeactivateUsersPermissions', UsersPermissionsDeactivateGuard],
        data: { titleKey: 'navigation.usersRights' },
      },
      {
        path: routesList.emailUploadManagement,
        loadComponent: () =>
          import('./email-upload-management/email-upload-management.component').then(
            (m) => m.EmailUploadManagementComponent,
          ),
        data: { titleKey: 'navigation.uploadManagement' },
      },
      {
        path: '',
        redirectTo: routesList.usersRights,
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersPermissionsRoutingModule {}
