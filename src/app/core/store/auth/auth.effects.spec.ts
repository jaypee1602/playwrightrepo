import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {Observable} from 'rxjs';
import {AuthEffects} from './auth.effects';
import {provideMockStore} from '@ngrx/store/testing';
import {HttpClientModule} from '@angular/common/http';
import {AuthService} from '@app/core/services/auth.service';


describe('AuthEffects', () => {
  let authService: AuthService;
  let effects: AuthEffects;
  let actions$: Observable<any>;


  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthEffects,
        {
          provide: AuthService,
          useValue: {
            logout: jest.fn()
          },
        },
        provideMockActions(() => actions$),
        provideMockStore()
      ],
      imports: [
        HttpClientModule
      ]
    });

    authService = TestBed.inject(AuthService);
    effects = TestBed.inject(AuthEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
