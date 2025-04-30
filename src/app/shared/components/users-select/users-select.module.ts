import { NgModule } from '@angular/core';
import { SharedModule } from '@app/shared/shared.module';
import { UsersSelectComponent } from './users-select.component';
import { UsersSelectContainerComponent } from './users-select.container';

@NgModule({
  declarations: [UsersSelectComponent, UsersSelectContainerComponent],
  imports: [SharedModule],
  exports: [UsersSelectContainerComponent],
})
export class UsersSelectModule {}
