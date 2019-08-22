import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {Observable} from 'rxjs';

import {WorkspaceEffects} from './workspace.effects';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('WorkspaceEffects', () => {
  let actions$: Observable<any>;
  let effects: WorkspaceEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        WorkspaceEffects,
        provideMockActions(() => actions$)
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        HttpClientModule
      ]
    });

    effects = TestBed.get(WorkspaceEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
