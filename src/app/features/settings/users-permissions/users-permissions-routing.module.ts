import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { UsersPermissionsDeactivateGuard } from '@app/shared/guards/users-permissions.deactivate.guard';
import { RightsManagementComponent } from './rights-management/rights-management.component';
import { UsersManagementComponent } from './users-management/users-management.component';
import { UsersPermissionsComponent } from './users-permissions.component';
import { CustomTitleResolver } from '@app/shared/resolvers/custom-title.resolver';

const routes: Routes = [
  {
    path: '',
    component: UsersPermissionsComponent,
    title: CustomTitleResolver,
    data: { titleKey: 'navigation.usersRights' },
    children: [
      {
        path: routesList.usersRights,
        component: UsersManagementComponent,
      },
      {
        path: routesList.usersRoles,
        component: RightsManagementComponent,
        canDeactivate: ['canDeactivateUsersPermissions', UsersPermissionsDeactivateGuard],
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
export class UsersPermissionsRoutingModule { }
