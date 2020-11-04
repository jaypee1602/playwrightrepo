import {NgModule} from '@angular/core';
import {UsersSelectComponent} from './users-select.component';
import {UsersSelectContainer} from './users-select.container';
import { SharedModule } from '@app/shared/shared.module';

@NgModule({
  declarations: [
    UsersSelectComponent,
    UsersSelectContainer
  ],
  imports: [
    SharedModule
  ],
  exports: [
    UsersSelectContainer
  ]
})
export class UsersSelectModule {
}
