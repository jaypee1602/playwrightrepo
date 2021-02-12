import {Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {TranslateService} from '@ngx-translate/core';
import {routesList} from '@app/constants';
import {Task} from '@app/core/models';

@Injectable({
  providedIn: 'root'
})
export class TasksNotificationsService {

  tasks$: BehaviorSubject<any[]> = new BehaviorSubject([]);

  private get tasks() {
    return this.tasks$.getValue();
  }

  constructor(
    private translateService: TranslateService
  ) {
  }

  addTask(task: Task) {
    if (!this.tasks.find(item => item.title === task.title)) {
      this.tasks$.next([...this.tasks, task]);
    }
  }

  removeTask(title: string) {
    this.tasks.forEach((item, index) => {
      if (item.title === title) {
        this.tasks.splice(index, 1);
      }
    });
    this.tasks$.next(this.tasks);
  }

  checkRefObjectAssigning(payments) {
    const needsAssign = payments.some(item => item.status === 'ACTIVATED');
    if (needsAssign) {
      this.addTask({
        title: this.translateService.instant('tasksNotifications.assignRefObject.title'), 
        url: '/settings/' + routesList.payments, 
        text: this.translateService.instant('tasksNotifications.assignRefObject.text'), 
      });
    } else {
      this.removeTask(this.translateService.instant('tasksNotifications.assignRefObject.title'));
    }
  }

}
