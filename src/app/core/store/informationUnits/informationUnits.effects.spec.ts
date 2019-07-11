
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable } from 'rxjs';

import { InformationUnitsEffects } from './informationUnits.effects';

describe('InformationUnitsEffects', () => {
  let actions$: Observable<any>;
  let effects: InformationUnitsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        InformationUnitsEffects,
        provideMockActions(() => actions$)
      ]
    });

    effects = TestBed.get(InformationUnitsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
