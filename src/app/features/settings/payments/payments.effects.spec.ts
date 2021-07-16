import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '@app/core/services';
import { Observable, of } from 'rxjs';
import { provideMockStore } from '@ngrx/store/testing';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold } from 'jest-marbles';
import { PaymentsEffects } from '@app/features/settings/payments/payments.effects';
import * as actions from '@app/features/settings/payments/payments.actions';
import { SharedTestModule } from '@app/shared/shared.module';
import { Action } from '@ngrx/store';

describe('PaymentsEffects', () => {
  let actions$: Observable<Action>;
  let effects: PaymentsEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
      providers: [
        PaymentsEffects,
        {
          provide: ApiService,
          useValue: {
            searchBanks: jest.fn(() => of([])),
          },
        },
        provideMockActions(() => actions$),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(PaymentsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('getDataOnRefObjectSelect', () => {
    it('should dispatch a SearchBanks action', () => {
      const action = actions.SearchBanks({ searchText: 'asd' });
      const expectedAction = actions.SearchBanksSuccess({ banks: [] });

      actions$ = of(action);

      const expected = cold('(a|)', { a: expectedAction });
      expect(effects.getDataOnRefObjectSelect$).toBeObservable(expected);
    });
  });
});
