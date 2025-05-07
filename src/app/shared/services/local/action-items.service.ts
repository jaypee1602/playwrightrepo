import { Injectable } from '@angular/core';
import { ActionItem, ActionItemStatusType, ActionItemsEnum } from '@app/shared/models/actionItems.model';
import { ActionItemsFacadeService } from '../facade/action-items.facade.service';
import { TasksNotificationsService } from './tasks-notifications.service';
import { BankUpdateWizardService } from './bank-update-wizard.service';

@Injectable({
  providedIn: 'root',
})
export class ActionItemsService {
  public actionItemsForNotifications: Partial<
    Record<ActionItemsEnum, { amount: number; [key: number]: ActionItem }>
  >;

  private actionItems: ActionItem[] = [];

  constructor(
    private tasksNotificationsService: TasksNotificationsService,
    private actionItemsFacadeService: ActionItemsFacadeService,
    private bankUpdateWizardService: BankUpdateWizardService,
  ) {
    this.createActionItemsObject();
  }

  public getAllActionitems(): ActionItem[] {
    return this.actionItems;
  }

  public addActionItemsInList(actionItem: ActionItem): void {
    this.actionItems = [...this.actionItems, actionItem];
  }

  public removeActionItemFromList(actionItemId: number) {
    this.actionItems = this.actionItems.filter((item) => item.id !== actionItemId);
  }

  private createActionItemsObject(): void {
    const actionItemsObject: Partial<Record<ActionItemsEnum, { amount: number; [key: number]: ActionItem }>> =
      {};

    Object.keys(ActionItemsEnum).forEach((key) => {
      if (isNaN(Number(key))) {
        actionItemsObject[key as ActionItemsEnum] = { amount: 0 };
      }
    });

    this.actionItemsForNotifications = actionItemsObject;
  }

  private processNotifications(actionItem: ActionItem, status: ActionItemStatusType): void {
    switch (actionItem.actionItemType) {
      case ActionItemsEnum.ASSIGN_BANK_ACCOUNT_TO_REF_OBJECT:
        this.tasksNotificationsService.checkRefObjectsAssigning(status, this.getActionItemAmount(actionItem));
        break;

      case ActionItemsEnum.COMPLETE_REF_OBJECT_SETUP:
        this.tasksNotificationsService.checkRefObjectsFields(
          status,
          this.getRefObjectActionitemsAmount(actionItem),
          actionItem,
        );
        break;

      case ActionItemsEnum.SAVE_BANK_LOGIN:
      case ActionItemsEnum.RENEW_BANK_LOGIN:
        this.tasksNotificationsService.checkActionItemsBankTrigger(actionItem, status);
        break;

      default:
        break;
    }
  }

  addNotificationMessage(actionItem: ActionItem) {
    this.processNotifications(actionItem, ActionItemStatusType.created);
  }

  resolveNotificationMessage(actionItemId: number) {
    const actionItem = this.getActionItemById(actionItemId);

    this.processNotifications(actionItem, ActionItemStatusType.resolved);
  }

  getActionItemAmount(actionItem: ActionItem): number {
    return this.actionItemsForNotifications[actionItem.actionItemType]?.amount || 0;
  }

  getRefObjectActionitemsAmount(actionItem: ActionItem): number {
    const countRefObjects = this.actionItems.reduce((acc, item) => {
      return acc + (item.refObjectId === actionItem.refObjectId ? 1 : 0);
    }, 0);

    return countRefObjects || 0;
  }

  deleteActionItem(actionItemId: number): void {
    const actionItem = this.getActionItemById(actionItemId);

    if (actionItem && this.actionItemsForNotifications[actionItem.actionItemType][actionItem.id]) {
      delete this.actionItemsForNotifications[actionItem.actionItemType][actionItem.id];
      this.actionItemsForNotifications[actionItem.actionItemType].amount -= 1;
    }
  }

  addActionItem(actionItem: ActionItem): void {
    if (!this.actionItemsForNotifications[actionItem.actionItemType][actionItem.id]) {
      this.actionItemsForNotifications[actionItem.actionItemType].amount += 1;
    }

    this.actionItemsForNotifications[actionItem.actionItemType][actionItem.id] = actionItem;
  }

  loadAndSetActionItems(): void {
    this.actionItemsFacadeService.selectActionItems().subscribe((actionItems: ActionItem[]) => {
      if (actionItems?.length) {
        this.actionItems = actionItems;

        this.bankUpdateWizardService.handleExisintActionItem(actionItems);
        const findSaveBankLoginActionItem = actionItems.find(
          (actionItem) => actionItem.actionItemType === ActionItemsEnum.SAVE_BANK_LOGIN,
        );
        actionItems.forEach((actionItem) => {
          this.addActionItem(actionItem);
          if (findSaveBankLoginActionItem && actionItem.actionItemType === ActionItemsEnum.RENEW_BANK_LOGIN) {
            this.addNotificationMessage(findSaveBankLoginActionItem);
          } else {
            this.addNotificationMessage(actionItem);
          }
        });
      }
    });
    this.actionItemsFacadeService.loadActionItems();
  }

  private getActionItemById(actionItemId: number): ActionItem {
    return this.actionItems.find((item) => item.id === actionItemId);
  }
}
