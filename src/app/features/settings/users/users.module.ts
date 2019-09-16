import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UsersComponent} from './users.component';
import {MatButtonModule, MatIconModule, MatMenuModule, MatRadioModule, MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [
    UsersComponent
  ],
  imports: [
    CommonModule,
    MatMenuModule,
    MatIconModule,
    MatButtonModule,
    MatSelectModule,
    MatRadioModule
  ],
  exports: [
    UsersComponent
  ]
})
export class UsersModule {
}
