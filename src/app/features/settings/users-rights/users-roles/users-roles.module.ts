import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { TealUIModule } from '@teal-ui';
import { UsersRolesComponent } from './users-roles.component';

@NgModule({
  declarations: [UsersRolesComponent],
  imports: [SharedModule, CommonModule, UsersSelectModule, TealUIModule],
  exports: [UsersRolesComponent],
})
export class UsersRolesModule {}
