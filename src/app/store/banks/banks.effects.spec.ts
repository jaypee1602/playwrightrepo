import { TranslateModule } from '@ngx-translate/core';
import { GeneralApiService } from '@app/shared/services/api';
import { Observable, of } from 'rxjs';
import { provideMockStore } from '@ngrx/store/testing';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { BanksEffects } from '@app/store/banks/banks.effects';
import { SharedTestModule } from '@app/shared/shared.module';
import { Action } from '@ngrx/store';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('PaymentsEffects', () => {
  let actions$: Observable<Action>;
  let effects: BanksEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot(), TranslateModule.forRoot()],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        BanksEffects,
        {
          provide: GeneralApiService,
          useValue: {
            searchBanks: jest.fn(() => of([])),
          },
        },
        provideMockActions(() => actions$),
        provideMockStore(),
      ],
    });

    effects = TestBed.inject(BanksEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
