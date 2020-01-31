import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UsersComponent} from './users.component';
import {UsersGridComponent} from './users-grid/users-grid.component';
import {ReactiveFormsModule} from '@angular/forms';
import {
  MatButtonModule,
  MatCheckboxModule,
  MatIconModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatSortModule,
  MatTableModule
} from '@angular/material';
import {CardViewModule} from '@app/components/card-view/card-view.module';
import {UpsertUserComponent} from './upsert-user/upsert-user.component';

@NgModule({
  declarations: [
    UsersComponent,
    UsersGridComponent,
    UpsertUserComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
    MatSelectModule,
    MatSortModule,
    CardViewModule
  ],
  exports: [
    UsersComponent
  ]
})
export class UsersModule {
}
