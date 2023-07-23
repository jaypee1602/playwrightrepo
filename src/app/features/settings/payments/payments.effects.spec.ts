import { TranslateModule } from '@ngx-translate/core';
import { ApiService } from '@app/shared/services/api';
import { Observable, of } from 'rxjs';
import { provideMockStore } from '@ngrx/store/testing';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { PaymentsEffects } from '@app/features/settings/payments/payments.effects';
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
});
