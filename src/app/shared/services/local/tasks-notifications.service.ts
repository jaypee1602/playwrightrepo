import { Injectable } from '@angular/core';
import { routesList } from '@app/shared/constants';
import { Task } from '@app/shared/models';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';
import { ActionItem, ActionItemStatusType } from '../../models/actionItems.model';
import { BankUpdateWizardService } from './bank-update-wizard.service';

@Injectable({
  providedIn: 'root',
})
export class TasksNotificationsService {
  tasks$: BehaviorSubject<Task[]> = new BehaviorSubject([]);

  private get tasks() {
    return this.tasks$.getValue();
  }

  get warningTasks(): boolean {
    return this.tasks?.some((task) => task.warning);
  }

  constructor(
    private translateService: TranslateService,
    private bankUpdateWizardService: BankUpdateWizardService,
  ) {}

  addTask(task: Task): void {
    if (!this.tasks.find((item) => (item.id ? item.id === task.id : item.title === task.title))) {
      this.tasks$.next(task.warning ? [task, ...this.tasks] : [...this.tasks, task]);
    }
  }

  removeTask(title: string, id?: number): void {
    this.tasks.forEach((item, index) => {
      if (id ? id === item.id : item.title === title) {
        this.tasks.splice(index, 1);
      }
    });
    this.tasks$.next(this.tasks);
  }

  checkRefObjectsAssigning(actionitemStatusType: ActionItemStatusType, amount: number): void {
    if (actionitemStatusType === ActionItemStatusType.created) {
      this.addTask({
        title: this.translateService.instant('tasksNotifications.assignRefObject.title'),
        url: `/bank-accounting/${routesList.payments}`,
        text: this.translateService.instant('tasksNotifications.assignRefObject.text'),
        iconName: 'mi-credit-card',
        warning: false,
      });
    } else if (actionitemStatusType === ActionItemStatusType.resolved && amount < 1) {
      this.removeTask(this.translateService.instant('tasksNotifications.assignRefObject.title'));
    }
  }

  checkRefObjectsFields(
    actionitemStatusType: ActionItemStatusType,
    refObjectsCount: number,
    actionItem: ActionItem,
  ): void {
    const generateCheckRefObjTitle = this.translateService.instant(
      'tasksNotifications.refObjectMissingFields.title',
      {
        refObjectName: actionItem.refObjectName || 'refObject',
      },
    );

    if (actionitemStatusType === ActionItemStatusType.created) {
      this.addTask({
        title: generateCheckRefObjTitle,
        id: actionItem.refObjectId,
        url: `/settings/${routesList.refObjects}`,
        iconName: 'mi-edit',
        text: this.translateService.instant('tasksNotifications.refObjectMissingFields.text'),
        warning: false,
      });
    } else if (actionitemStatusType === ActionItemStatusType.resolved && refObjectsCount <= 1) {
      this.removeTask(generateCheckRefObjTitle, actionItem.refObjectId);
    }
  }

  checkActionItemsBankTrigger(
    actionItem: ActionItem,
    actionitemStatusType: ActionItemStatusType,
    actionItems: ActionItem[] = [],
  ): void {
    const generateBankRenewalTitlte = this.translateService.instant('tasksNotifications.bankRenewal.title', {
      bankAccountName:
        actionItem.bankName || this.translateService.instant('tasksNotifications.bankRenewal.yourBank'),
    });

    if (actionitemStatusType === ActionItemStatusType.created) {
      this.addTask({
        title: generateBankRenewalTitlte,
        id: actionItem.id,
        text: this.translateService.instant('tasksNotifications.bankRenewal.text'),
        iconName: 'mi-refresh',
        warning: true,
        action: () => this.bankUpdateWizardService.openBankUpdateWizard(actionItem, actionItems),
      });
    } else {
      this.removeTask(generateBankRenewalTitlte, actionItem.id);
      this.bankUpdateWizardService.closeBankUpdateWizard();
    }
  }
}
