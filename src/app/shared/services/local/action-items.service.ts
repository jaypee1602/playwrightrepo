import { Injectable } from '@angular/core';
import { ActionItem, ActionItemStatusType, ActionItemsEnum } from '@app/shared/models/actionItems.model';
import { ActionItemsFacadeService } from '../facade/action-items.facade.service';
import { TasksNotificationsService } from './tasks-notifications.service';

@Injectable({
  providedIn: 'root',
})
export class ActionItemsService {
  public actionItemsForNotifications: Record<ActionItemsEnum, { amount: number; [key: number]: ActionItem }>;

  private actionItems: ActionItem[] = [];

  constructor(
    private tasksNotificationsService: TasksNotificationsService,
    private actionItemsFacadeService: ActionItemsFacadeService,
  ) {
    this.createActionItemsObject();
  }

  public addActionItemsInList(actionItem: ActionItem): void {
    this.actionItems.push(actionItem);
  }

  private createActionItemsObject(): void {
    const actionItemsObject: Record<ActionItemsEnum, { amount: number; [key: number]: ActionItem }> =
      {} as any;

    Object.keys(ActionItemsEnum).forEach((key) => {
      if (isNaN(Number(key))) {
        actionItemsObject[key as ActionItemsEnum] = { amount: 0 };
      }
    });

    this.actionItemsForNotifications = actionItemsObject;
  }

  private processNotifications(actionItem: ActionItem, status: ActionItemStatusType): void {
    switch (actionItem.type) {
      case ActionItemsEnum.ASSIGN_BANK_ACCOUNT_TO_REF_OBJECT:
        this.tasksNotificationsService.checkRefObjectsAssigning(status, this.getActionItemAmount(actionItem));
        break;

      case ActionItemsEnum.COMPLETE_REF_OBJECT_SETUP:
        this.tasksNotificationsService.checkRefObjectsFields(
          status,
          this.getActionItemAmount(actionItem),
          actionItem,
        );
        break;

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
    return this.actionItemsForNotifications[actionItem.type]?.amount || 0;
  }

  deleteActionItem(actionItemId: number): void {
    const actionItem = this.getActionItemById(actionItemId);

    if (actionItem && this.actionItemsForNotifications[actionItem.type][actionItem.id]) {
      delete this.actionItemsForNotifications[actionItem.type][actionItem.id];
      this.actionItemsForNotifications[actionItem.type].amount -= 1;
    }
  }

  addActionItem(actionItem: ActionItem): void {
    if (!this.actionItemsForNotifications[actionItem.type][actionItem.id]) {
      this.actionItemsForNotifications[actionItem.type].amount += 1;
    }

    this.actionItemsForNotifications[actionItem.type][actionItem.id] = actionItem;
  }

  loadAndSetActionItems(): void {
    this.actionItemsFacadeService.selectActionItems().subscribe((actionItems: ActionItem[]) => {
      if (actionItems?.length) {
        this.actionItems = actionItems;

        actionItems.forEach((actionItem) => {
          this.addActionItem(actionItem);
          this.addNotificationMessage(actionItem);
        });
      }
    });
    this.actionItemsFacadeService.loadActionItems();
  }

  private getActionItemById(actionItemId: number): ActionItem {
    return this.actionItems.find((item) => item.id === actionItemId);
  }
}
