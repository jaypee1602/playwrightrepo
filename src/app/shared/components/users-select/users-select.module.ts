import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { UsersSelectComponent } from './users-select.component';
import { UsersSelectContainer } from './users-select.container';

@NgModule({
  declarations: [UsersSelectComponent, UsersSelectContainer],
  imports: [SharedModule],
  exports: [UsersSelectContainer],
})
export class UsersSelectModule {}
