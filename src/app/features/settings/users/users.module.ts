import { NgModule } from '@angular/core';
import { CardViewModule } from '@app/components/card-view/card-view.module';
import { SharedModule } from '@app/shared/shared.module';
import { UsersComponent } from './users.component';
import { UsersGridComponent } from './users-grid/users-grid.component';
import { UpsertUserComponent } from './upsert-user/upsert-user.component';

@NgModule({
  declarations: [UsersComponent, UsersGridComponent, UpsertUserComponent],
  imports: [SharedModule, CardViewModule],
  exports: [UsersComponent],
})
export class UsersModule {}
