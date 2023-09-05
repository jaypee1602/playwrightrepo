import { ActionItem, ActionItemStatusType } from './actionItems.model';

export interface ActionItemsWSResponse {
  actionItem?: ActionItem;
  actionItemId?: number;
  type: ActionItemStatusType;
}
