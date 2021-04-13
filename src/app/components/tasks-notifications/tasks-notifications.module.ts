import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@app/shared/shared.module';
import { TasksNotificationsComponent } from './tasks-notifications.component';

@NgModule({
  declarations: [TasksNotificationsComponent],
  imports: [CommonModule, SharedModule],
  exports: [TasksNotificationsComponent],
})
export class TasksNotificationsModule {}
