import { Injectable } from '@angular/core';
import { routesList } from '@app/constants';
import { BankAccount, PaymentAccountStatus, RefObject, Task } from '@app/core/models';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';
import { ActionItemsService } from './action-items.service';
import { ActionItem, ActionItemStatusType } from '../models/actionItems.model';

@Injectable({
  providedIn: 'root',
})
export class TasksNotificationsService {
  tasks$: BehaviorSubject<Task[]> = new BehaviorSubject([]);

  private get tasks() {
    return this.tasks$.getValue();
  }

  constructor(private translateService: TranslateService, private actionItemsService: ActionItemsService) {}

  addTask(task: Task): void {
    if (!this.tasks.find((item) => item.title === task.title)) {
      this.tasks$.next([...this.tasks, task]);
    }
  }

  removeTask(title: string): void {
    this.tasks.forEach((item, index) => {
      if (item.title === title) {
        this.tasks.splice(index, 1);
      }
    });
    this.tasks$.next(this.tasks);
  }

  checkRefObjectsAssigning(payments: BankAccount[]): void {
    const needsAssign = payments.some((item) => item.status === PaymentAccountStatus.IMPORTED);
    if (needsAssign) {
      this.addTask({
        title: this.translateService.instant('tasksNotifications.assignRefObject.title'),
        url: `/settings/${routesList.payments}`,
        text: this.translateService.instant('tasksNotifications.assignRefObject.text'),
      });
    } else {
      this.removeTask(this.translateService.instant('tasksNotifications.assignRefObject.title'));
    }
  }

  checkRefObjectsFields(refObjects: RefObject[]): void {
    const areFieldsMissing = refObjects.some((item) => !item.clientNumber && !item.consultantNumber);
    if (areFieldsMissing) {
      this.addTask({
        title: this.translateService.instant('tasksNotifications.refObjectMissingFields.title'),
        url: `/settings/${routesList.refObjects}`,
        text: this.translateService.instant('tasksNotifications.refObjectMissingFields.text'),
      });
    } else {
      this.removeTask(this.translateService.instant('tasksNotifications.refObjectMissingFields.title'));
    }
  }

  checkActionItemsBankTrigger(actionItem: ActionItem, actionitemStatusType: ActionItemStatusType): void {
    const generateBankRenewalTitlte = this.translateService.instant('actionItems.bankRenewalTitle', {
      bankAccountName: actionItem.bankConnectionName || '',
    });

    if (actionitemStatusType === ActionItemStatusType.created) {
      this.addTask({
        title: generateBankRenewalTitlte,
        text: this.translateService.instant('actionItems.bankRenewalDescription'),
        action: () => this.actionItemsService.triggerBankLogin(actionItem.id),
      });
    } else {
      this.removeTask(generateBankRenewalTitlte);
    }
  }
}
