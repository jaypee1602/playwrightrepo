import { NgModule } from '@angular/core';
import { RefObjectSelectModule } from '@app/shared/components/ref-object-select/ref-object-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { UsersPermissionsRoutingModule } from './users-permissions-routing.module';
import { UsersPermissionsComponent } from './users-permissions.component';
import { UsersManagementComponent } from './users-management/users-management.component';
import { RightsManagementComponent } from './rights-management/rights-management.component';

@NgModule({
  declarations: [UsersPermissionsComponent, UsersManagementComponent, RightsManagementComponent],
  imports: [SharedModule, UsersPermissionsRoutingModule, RefObjectSelectModule],
  exports: [UsersPermissionsComponent],
})
export class UsersPermissionsModule {}
