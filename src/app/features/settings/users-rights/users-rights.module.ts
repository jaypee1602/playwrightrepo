import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {UsersRightsComponent} from './users-rights.component';
import {MatButtonModule, MatIconModule, MatMenuModule, MatRadioModule, MatSelectModule} from '@angular/material';

@NgModule({
  declarations: [
    UsersRightsComponent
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
    UsersRightsComponent
  ]
})
export class UsersRightsModule {
}
