import { ActionItem } from '@app/shared/models/actionItems.model';
import { Action, createReducer, on } from '@ngrx/store';
import { ActionItemsActions } from './action-items.actions';

export interface ActionItemsState {
  isLoading: boolean;
  actionItems?: ActionItem[];
}

export const initialState: ActionItemsState = {
  isLoading: false,
  actionItems: [],
};

const actionItemsReducer = createReducer(
  initialState,
  on(ActionItemsActions.ActionItemsTriggerBankLogin, (state) => ({ ...state, isLoading: true })),
  on(ActionItemsActions.ActionItemsTriggerBankLoginSuccess, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(ActionItemsActions.ActionItemsTriggerBankLoginFail, (state) => ({ ...state, isLoading: false })),
  on(ActionItemsActions.ActionItemsLoad, (state) => ({ ...state, isLoading: true })),
  on(ActionItemsActions.ActionItemsLoadSuccess, (state, { actionItems }) => ({
    ...state,
    actionItems,
    isLoading: false,
  })),
  on(ActionItemsActions.ActionItemsLoadFail, (state) => ({ ...state, isLoading: false })),
);

export function reducer(state: ActionItemsState | undefined, action: Action): ActionItemsState {
  return actionItemsReducer(state, action);
}
