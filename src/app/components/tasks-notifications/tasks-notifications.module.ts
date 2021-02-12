import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TasksNotificationsComponent} from './tasks-notifications.component';
import {SharedModule} from '@app/shared/shared.module';

@NgModule({
  declarations: [
    TasksNotificationsComponent
  ],
  imports: [
    CommonModule,
    SharedModule
  ],
  exports: [
    TasksNotificationsComponent
  ]
})
export class TasksNotificationsModule { }
