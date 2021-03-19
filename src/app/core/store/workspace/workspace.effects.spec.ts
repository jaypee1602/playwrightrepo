import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { ApiService } from '@app/core/services';
import {
  generateMockWorkspace,
  Workspace,
} from '@app/core/models/workspace.model';
import { WorkspaceEffects } from './workspace.effects';
import {
  loadWorkspace,
  loadWorkspaceSuccess,
  loadWorkspaceFail,
} from './workspace.actions';

describe('WorkspaceEffects', () => {
  let apiService: ApiService;
  let effects: WorkspaceEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WorkspaceEffects,
        {
          provide: ApiService,
          useValue: {
            getWorkspace: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(WorkspaceEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadWorkspace', () => {
    it('should return an loadWorkspaceSuccess action, with workspace, on success', () => {
      const workspace: Workspace = generateMockWorkspace();
      const action = loadWorkspace();
      const outcome = loadWorkspaceSuccess({ workspace });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: workspace });
      const expected = cold('--b', { b: outcome });
      apiService.getWorkspace = jest.fn(() => response);

      expect(effects.loadWorkspace$).toBeObservable(expected);
    });

    it('should return an loadWorkspaceFail action, with an error, on failure', () => {
      const action = loadWorkspace();
      const outcome = loadWorkspaceFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getWorkspace = jest.fn(() => response);

      expect(effects.loadWorkspace$).toBeObservable(expected);
    });
  });
});
