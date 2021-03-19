import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { routesList } from '@app/constants';
import { Task, PaymentAccountStatus } from '@app/core/models';

@Injectable({
  providedIn: 'root',
})
export class TasksNotificationsService {
  tasks$: BehaviorSubject<any[]> = new BehaviorSubject([]);

  private get tasks() {
    return this.tasks$.getValue();
  }

  constructor(private translateService: TranslateService) {}

  addTask(task: Task) {
    if (!this.tasks.find((item) => item.title === task.title)) {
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

  checkRefObjectsAssigning(payments) {
    const needsAssign = payments.some(
      (item) => item.status === PaymentAccountStatus.IMPORTED,
    );
    if (needsAssign) {
      this.addTask({
        title: this.translateService.instant(
          'tasksNotifications.assignRefObject.title',
        ),
        url: `/settings/${routesList.payments}`,
        text: this.translateService.instant(
          'tasksNotifications.assignRefObject.text',
        ),
      });
    } else {
      this.removeTask(
        this.translateService.instant(
          'tasksNotifications.assignRefObject.title',
        ),
      );
    }
  }

  checkRefObjectsFields(refObjects) {
    const areFieldsMissing = refObjects.some(
      (item) => !item.clientNumber && !item.consultantNumber,
    );
    if (areFieldsMissing) {
      this.addTask({
        title: this.translateService.instant(
          'tasksNotifications.refObjectMissingFields.title',
        ),
        url: `/settings/${routesList.refObjects}`,
        text: this.translateService.instant(
          'tasksNotifications.refObjectMissingFields.text',
        ),
      });
    } else {
      this.removeTask(
        this.translateService.instant(
          'tasksNotifications.refObjectMissingFields.title',
        ),
      );
    }
  }
}
