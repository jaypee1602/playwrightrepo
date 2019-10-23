import {Action, createReducer, on} from '@ngrx/store';
import {Workspace} from '../../models';
import * as WorkspaceActions from './workspace.actions';

export interface WorkspaceState {
  workspace: Workspace | null;
  isLoading: boolean;
}

export const initialState: WorkspaceState = {
  workspace: null,
  isLoading: false
};

const workspaceReducer = createReducer(
  initialState,
  on(WorkspaceActions.loadWorkspace, state => ({...state, isLoading: true})),
  on(WorkspaceActions.loadWorkspaceSuccess, (state, {workspace}) => ({...state, isLoading: false, workspace})),
  on(WorkspaceActions.loadWorkspaceFailure, state => ({...state, isLoading: false, workspace: null})),
);

export function reducer(state: WorkspaceState | undefined, action: Action) {
  return workspaceReducer(state, action);
}
