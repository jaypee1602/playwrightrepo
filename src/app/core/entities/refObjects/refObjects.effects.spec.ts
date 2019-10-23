import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {Observable} from 'rxjs';

import {RefObjEffects} from './refObjects.effects';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import {MatDialogModule} from '@angular/material';

describe('RefObjEffects', () => {
  let actions$: Observable<any>;
  let effects: RefObjEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RefObjEffects,
        provideMockActions(() => actions$)
      ],
      imports: [
        HttpClientModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
        MatDialogModule
      ]
    });

    effects = TestBed.get(RefObjEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
