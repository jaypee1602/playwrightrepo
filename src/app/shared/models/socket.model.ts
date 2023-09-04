import { ActionItem, ActionItemStatusType } from './actionItems.model';

export interface ActionItemsWSResponse {
  actionItem: ActionItem;
  type: ActionItemStatusType;
}
