import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersSelectModule } from '@app/components/users-select/users-select.module';
import { SharedModule } from '@app/shared/shared.module';
import { UsersRolesComponent } from './users-roles.component';

@NgModule({
  declarations: [UsersRolesComponent],
  imports: [SharedModule, CommonModule, UsersSelectModule],
  exports: [UsersRolesComponent],
})
export class UsersRolesModule {}
