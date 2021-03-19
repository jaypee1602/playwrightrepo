import { Workspace, generateMockWorkspace } from '@app/core/models';
import { reducer, initialState } from './workspace.reducer';
import {
  loadWorkspace,
  loadWorkspaceSuccess,
  loadWorkspaceFail,
} from './workspace.actions';

describe('Workspace Reducer', () => {
  const workspace: Workspace = generateMockWorkspace();
  const error = new Error();

  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Workspace API] Load Workspace', () => {
    it('should toggle isLoading in state', () => {
      const action = loadWorkspace();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[InfoUnitComments API] Comments Load Success', () => {
    it('should load workspace to state', () => {
      const action = loadWorkspaceSuccess({ workspace });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        workspace,
        isLoading: false,
      });
    });
  });

  describe('[Workspace API] Loaded Workspace Failed', () => {
    it('should toggle myUserIsLoading in state on error', () => {
      const action = loadWorkspaceFail({ error });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        workspace: null,
        isLoading: false,
      });
    });
  });
});
