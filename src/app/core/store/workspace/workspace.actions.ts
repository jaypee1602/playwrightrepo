import {createAction, props} from '@ngrx/store';
import {Workspace} from '@app/core/models';

export const loadWorkspace = createAction(
  '[Workspace API] Load Workspace'
);

export const loadWorkspaceSuccess = createAction(
  '[Workspace API] Loaded Workspace Successfully',
  props<{ workspace: Workspace }>()
);

export const loadWorkspaceFailure = createAction(
  '[Workspace API] Loaded Workspace Failed',
  props<{ error: any }>()
);




