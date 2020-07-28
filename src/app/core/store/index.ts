import {
  ActionReducer,
  ActionReducerMap,
  MetaReducer
} from '@ngrx/store';
import {environment} from '../../../environments/environment';

import * as AuthActions from './auth/auth.actions';
import * as auth from './auth';
import * as workspace from './workspace';
import * as user from './user';
import * as app from './app';
import * as unifiedProcessView from '@app/features/unifiedProcessView';
import * as manualBooking from '@app/features/accounting/manualBooking';
import * as infoUnitComments from '@app/components/infoUnit/info-unit-comment';
import * as payments from '@app/features/settings/payments';
import * as bankAccounting from '@app/features/bank-accounting';
import * as taskManager from '@app/features/dashboard/task-manager';
import {EntityState, EntityReducer, EntityEffects} from '@app/core/entities';

export interface State {
  entity: EntityState;
  auth: auth.AuthState;
  workspace: workspace.WorkspaceState;
  user: user.UserState;
  unifiedProcessView: unifiedProcessView.UnifiedProcessViewState;
  manualBooking: manualBooking.ManualBookingState;
  infoUnitComments: infoUnitComments.InfoUnitCommentsState;
  payments: payments.PaymentsState;
  bankAccounting: bankAccounting.BankAccountingState;
  taskManager: taskManager.TaskManagerState;
}

export const reducers: ActionReducerMap<State> = {
  entity: EntityReducer,
  auth: auth.reducer,
  workspace: workspace.reducer,
  user: user.reducer,
  unifiedProcessView: unifiedProcessView.reducer,
  manualBooking: manualBooking.reducer,
  payments: payments.reducer,
  bankAccounting: bankAccounting.reducer,
  infoUnitComments: infoUnitComments.reducer,
  taskManager: taskManager.reducer,
};

// console.log all actions
export function debug(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state: State, action: any) => {
    if (action.type === AuthActions.logout.type) {
      state = undefined;
    }
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<State>[] = !environment.production
  ? [debug]
  : [];

export const effects = [
  ...EntityEffects,
  app.AppEffects,
  auth.AuthEffects,
  workspace.WorkspaceEffects,
  user.UserEffects,
  unifiedProcessView.UnifiedProcessViewEffects,
  manualBooking.ManualBookingEffects,
  infoUnitComments.InfoUnitCommentsEffects,
  payments.PaymentsEffects,
  bankAccounting.BankAccountingEffects,
  taskManager.TaskManagerEffects
];
