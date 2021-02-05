import { TranslateModule } from '@ngx-translate/core';
import {ApiService} from '@app/core/services';
import {Observable, of} from 'rxjs';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {Store} from '@ngrx/store';
import {cold} from 'jest-marbles';
import {PaymentsEffects} from '@app/features/settings/payments/payments.effects';
import * as actions from '@app/features/settings/payments/payments.actions';
import { SharedTestModule } from '@app/shared/shared.module';

describe('PaymentsEffects', () => {
  let apiService: ApiService;
  let actions$: Observable<any>;
  let effects: PaymentsEffects;
  let store: MockStore<{ detailsForm: any }>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
      ],
      providers: [
        PaymentsEffects,
        {
          provide: ApiService,
          useValue: {
            searchBanks: jest.fn(() => of([])),
          },
        },
        provideMockActions(() => actions$),
        provideMockStore()
      ]
    });

    apiService = TestBed.get(ApiService);
    store = TestBed.get(Store);
    effects = TestBed.get(PaymentsEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('getDataOnRefObjectSelect', () => {
    it('should dispatch a SearchBanks action', () => {
      const action = actions.SearchBanks({ searchText: 'asd' });
      const expectedAction = actions.SearchBanksSuccess({banks: []});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});
      expect(effects.getDataOnRefObjectSelect$).toBeObservable(expected);
    });
  });
});
