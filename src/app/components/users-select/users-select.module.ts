import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatProgressSpinnerModule, MatSelectModule} from '@angular/material';
import {ReactiveFormsModule} from '@angular/forms';
import {UsersSelectComponent} from './users-select.component';
import {UsersSelectContainer} from './users-select.container';

@NgModule({
  declarations: [
    UsersSelectComponent,
    UsersSelectContainer
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  exports: [
    UsersSelectComponent,
    UsersSelectContainer
  ]
})
export class UsersSelectModule {
}
