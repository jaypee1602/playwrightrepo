import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { TealUIModule } from '@teal-ui';
import { UsersComponent } from './users.component';
import { UsersGridComponent } from './users-grid/users-grid.component';
import { UpsertUserComponent } from './upsert-user/upsert-user.component';

@NgModule({
  declarations: [UsersComponent, UsersGridComponent, UpsertUserComponent],
  imports: [SharedModule, CardViewModule, UsersSelectModule, TealUIModule],
  exports: [UsersComponent],
})
export class UsersModule {}
