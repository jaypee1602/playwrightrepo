import {Component, OnInit} from '@angular/core';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {TasksNotificationsService} from '@app/core/services';
import {Task} from '@app/core/models';

@UntilDestroy()
@Component({
  selector: 'do-tasks-notifications',
  templateUrl: './tasks-notifications.component.html',
  styleUrls: ['./tasks-notifications.component.scss']
})
export class TasksNotificationsComponent implements OnInit {

  isOpened = false;
  tasks: Task[] = [];

  constructor(private tasksNotificationsService: TasksNotificationsService) {
    tasksNotificationsService.tasks$.pipe(untilDestroyed(this)).subscribe(tasks => this.tasks = tasks);
  }

  ngOnInit() {
  }
}
