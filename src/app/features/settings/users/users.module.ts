import {NgModule} from '@angular/core';
import {UsersComponent} from './users.component';
import {UsersGridComponent} from './users-grid/users-grid.component';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {UpsertUserComponent} from './upsert-user/upsert-user.component';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    UsersComponent,
    UsersGridComponent,
    UpsertUserComponent
  ],
  imports: [
    SharedModule,
    CardViewModule
  ],
  exports: [
    UsersComponent
  ]
})
export class UsersModule {
}
