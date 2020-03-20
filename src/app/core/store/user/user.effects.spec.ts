import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable} from 'rxjs';
import {UserEffects} from './user.effects';
import {ApiService} from '@app/core/services';
import {generateMockUser, User} from '@app/core/models';
import {MyUserLoad, MyUserLoadFail, MyUserLoadSuccess} from './user.actions';


describe('WorkspaceEffects', () => {
  let apiService: ApiService;
  let effects: UserEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UserEffects,
        {
          provide: ApiService,
          useValue: {
            getMyUser: jest.fn()
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(UserEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadMyUser', () => {
    it('should return an MyUserLoadSuccess action, with the user, on success', () => {
      const user: User = generateMockUser();
      const action = MyUserLoad();
      const outcome = MyUserLoadSuccess({user});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: user});
      const expected = cold('--b', {b: outcome});
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });

    it('should return an MyUserLoadFail action, with an error, on failure', () => {
      const action = MyUserLoad();
      const outcome = MyUserLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });
  });
});
