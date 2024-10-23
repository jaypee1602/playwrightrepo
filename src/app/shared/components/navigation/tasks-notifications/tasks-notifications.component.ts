import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TasksNotificationsService } from '@app/shared/services/local';
import { Task } from '@app/shared/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-tasks-notifications',
  templateUrl: './tasks-notifications.component.html',
  styleUrls: ['./tasks-notifications.component.scss'],
})
export class TasksNotificationsComponent {
  isOpened = false;

  tasks$: Observable<Task[]>;

  @Input() showNotificationBadge: boolean;

  @Output() toggleTask = new EventEmitter();

  get warningTasks(): boolean {
    return this.tasksNotificationsService.warningTasks;
  }

  constructor(private tasksNotificationsService: TasksNotificationsService) {
    this.tasks$ = this.tasksNotificationsService.tasks$;
  }

  public calculateTasksAmount(tasksAmount: number): number | string {
    return tasksAmount < 9 ? tasksAmount : '9+';
  }

  public taskAction(task: Task): void {
    if (task.action && typeof task.action === 'function') {
      task.action();
    }
    this.isOpened = !this.isOpened;
  }
}
