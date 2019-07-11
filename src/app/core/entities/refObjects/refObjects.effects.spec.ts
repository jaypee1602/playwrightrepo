import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { RefObjectsEffects } from './refObjects.effects';

describe('RefObjectsEffects', () => {
  let actions$: Observable<any>;
  let effects: RefObjectsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        RefObjectsEffects,
        provideMockActions(() => actions$)
      ]
    });

    effects = TestBed.get(RefObjectsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
