import { Action, ActionReducer, ActionReducerMap, MetaReducer } from '@ngrx/store';

import * as unifiedProcessView from '@app/store/unified-process-view';
import * as banks from '@app/store/banks';
import * as bankAccounting from '@app/features/bank-accounting';
import * as dashboard from '@app/store/dashboard';
import { EntityReducer, EntityEffects } from '@app/store/entities';
import { State } from '@app/shared/models';
import { environment } from '../../environments/environment';
import * as auth from './auth';
import * as app from './app';
import * as myUser from './my-user';
import * as tasksNotifications from './tasks-notifications';
import * as actionItems from './action-items';

export const reducers: ActionReducerMap<State> = {
  entity: EntityReducer,
  auth: auth.reducer,
  myUser: myUser.reducer,
  unifiedProcessView: unifiedProcessView.reducer,
  banks: banks.reducer,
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
  banks.BanksEffects,
  bankAccounting.BankAccountingEffects,
  dashboard.DashboardEffects,
  tasksNotifications.TasksNotificationsEffects,
  actionItems.ActionItemsEffects,
];
