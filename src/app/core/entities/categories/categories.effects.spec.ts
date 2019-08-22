import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {Observable} from 'rxjs';

import {CategoriesEffects} from './categories.effects';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('CategoriesEffects', () => {
  let actions$: Observable<any>;
  let effects: CategoriesEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CategoriesEffects,
        provideMockActions(() => actions$)
      ],
      imports: [
        HttpClientModule,
        StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
      ]
    });

    effects = TestBed.get(CategoriesEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
