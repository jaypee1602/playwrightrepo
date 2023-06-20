import { Action, ActionReducer, ActionReducerMap, MetaReducer } from '@ngrx/store';

import * as unifiedProcessView from '@app/features/unifiedProcessView';
import * as payments from '@app/features/settings/payments';
import * as bankAccounting from '@app/features/bank-accounting';
import * as dashboard from '@app/features/dashboard-new/dashboard-state';
import { EntityState, EntityReducer, EntityEffects } from '@app/core/entities';
import { environment } from '../../../environments/environment';
import * as auth from './auth';
import * as app from './app';
import * as myUser from './my-user';
import * as tasksNotifications from './tasks-notifications';
import * as actionItems from './action-items';

export interface State {
  entity: EntityState;
  auth: auth.AuthState;
  myUser: myUser.MyUserState;
  unifiedProcessView: unifiedProcessView.UnifiedProcessViewState;
  payments: payments.PaymentsState;
  bankAccounting: bankAccounting.BankAccountingState;
  dashboard: dashboard.DashboardState;
  actionItems: actionItems.ActionItemsState;
}

export const reducers: ActionReducerMap<State> = {
  entity: EntityReducer,
  auth: auth.reducer,
  myUser: myUser.reducer,
  unifiedProcessView: unifiedProcessView.reducer,
  payments: payments.reducer,
  bankAccounting: bankAccounting.reducer,
  dashboard: dashboard.reducer,
  actionItems: actionItems.reducer,
};

export function debug(reducer: ActionReducer<State, Action>): (state: State, action: Action) => State {
  return (state: State, action: Action) => reducer(state, action);
}

export const metaReducers: MetaReducer<State>[] = !environment.production ? [debug] : [];

export const effects = [
  ...EntityEffects,
  app.AppEffects,
  auth.AuthEffects,
  myUser.MyUserEffects,
  unifiedProcessView.UnifiedProcessViewEffects,
  payments.PaymentsEffects,
  bankAccounting.BankAccountingEffects,
  dashboard.DashboardEffects,
  tasksNotifications.TasksNotificationsEffects,
  actionItems.ActionItemsEffects,
];
