import { ActionReducer, ActionReducerMap, MetaReducer } from '@ngrx/store';

import * as unifiedProcessView from '@app/features/unifiedProcessView';
import * as payments from '@app/features/settings/payments';
import * as bankAccounting from '@app/features/bank-accounting';
import * as dashboard from '@app/features/dashboard';
import { EntityState, EntityReducer, EntityEffects } from '@app/core/entities';
import { environment } from '../../../environments/environment';
import * as auth from './auth';
import * as app from './app';
import * as user from './user';
import * as tasksNotifications from './tasks-notifications';

export interface State {
  entity: EntityState;
  auth: auth.AuthState;
  user: user.UserState;
  unifiedProcessView: unifiedProcessView.UnifiedProcessViewState;
  payments: payments.PaymentsState;
  bankAccounting: bankAccounting.BankAccountingState;
  dashboard: dashboard.DashboardState;
}

export const reducers: ActionReducerMap<State> = {
  entity: EntityReducer,
  auth: auth.reducer,
  user: user.reducer,
  unifiedProcessView: unifiedProcessView.reducer,
  payments: payments.reducer,
  bankAccounting: bankAccounting.reducer,
  dashboard: dashboard.reducer,
};

// console.log all actions
export function debug(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state: State, action: any) => {
    console.log('action', action);
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<State>[] = !environment.production ? [debug] : [debug];

export const effects = [
  ...EntityEffects,
  app.AppEffects,
  auth.AuthEffects,
  user.UserEffects,
  unifiedProcessView.UnifiedProcessViewEffects,
  payments.PaymentsEffects,
  bankAccounting.BankAccountingEffects,
  dashboard.DashboardEffects,
  tasksNotifications.TasksNotificationsEffects,
];
