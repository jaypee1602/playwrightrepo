import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold } from 'jest-marbles';
import { Observable, of } from 'rxjs';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationService } from '@app/core/services';
import { FormWizardService } from '@app/components/form-wizard/form-wizard.service';
import { authSuccess } from '@app/core/store/auth';
import { EntityActions } from '@app/core/entities';
import { generateMockUser, User } from '@app/core/models';
import { MyUserLoad, MyUserLoadSuccess, MyUserRightsLoad } from '@app/core/store/my-user';
import { provideMockStore } from '@ngrx/store/testing';
import { TranslateModule } from '@ngx-translate/core';
import { Action } from '@ngrx/store';
import { AppEffects } from './app.effects';
import {MatDialog} from "@angular/material/dialog";

describe('AppEffects', () => {
  let notificationService: NotificationService;
  let formWizardService: FormWizardService;
  let actions$: Observable<Action>;
  let effects: AppEffects;

  const token =
    'token: "v2.local.vJIjS3V3Oto8Pq44Kr_vNUaTWt4muBnWP6dczR25ET2WgiSL0o0rS62Be9SAgjyEWdLv5YzcECcZlZpyQR-StOaG9N3kT8aS5uuX' +
    '-Oh5mNfvcAh9YxvCrvAOhvqK5Fura6pTezhIX_BiW2HyyIVJ7Gz2LcFaliW8PSnGk0FeH7NnvqI7hGjQY8KRxQEcLjIpGtlujhhDci1itA"';
  const successMessage = 'message';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AppEffects,
        provideMockActions(() => actions$),
        provideMockStore(),
        {
          provide: NotificationService,
          useValue: {
            open: jest.fn(),
          },
        },
        {
          provide: FormWizardService,
          useValue: {},
        },
        {
          provide: MatDialog,
          useValue: {},
        }
      ],
      imports: [MatSnackBarModule, TranslateModule.forRoot()],
    });

    notificationService = TestBed.inject(NotificationService);
    formWizardService = TestBed.inject(FormWizardService);
    effects = TestBed.inject(AppEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('appLoadAfterAuthSuccess', () => {
    it('should dispatch MyUserLoad and CategoriesLoad actions', () => {
      const action = authSuccess({ token });
      const expectedAction1 = MyUserLoad();
      const expectedAction2 = EntityActions.CategoriesActions.CategoriesLoad();
      const expectedAction3 = EntityActions.PaymentsActions.PaymentsLoad();

      actions$ = of(action);

      const expected = cold('(abc|)', {
        a: expectedAction1,
        b: expectedAction2,
        c: expectedAction3,
      });

      effects.appLoadAfterAuthSuccess$.subscribe(() => {
        expect(effects.appLoadAfterAuthSuccess$).toBeObservable(expected);
      });
    });
  });

  describe('appLoadRefObject', () => {
    it('should dispatch RefObjLoad action', (done) => {
      const user: User = generateMockUser();

      const action = MyUserLoadSuccess({ user });
      const expectedAction = EntityActions.RefObjActions.RefObjLoad();

      actions$ = of(action);

      const expected = cold('(a|)', { a: expectedAction });

      effects.appLoadRefObject$.subscribe(() => {
        expect(effects.appLoadRefObject$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('appLoadUserRights', () => {
    it('should dispatch RefObjLoad action', (done) => {
      const user: User = generateMockUser();

      const action = MyUserLoadSuccess({ user });
      const expectedAction = MyUserRightsLoad({ user });

      actions$ = of(action);

      const expected = cold('(a|)', { a: expectedAction });

      effects.appLoadUserRights$.subscribe(() => {
        expect(effects.appLoadUserRights$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('appSuccessNotifications', () => {
    it('should call notificationService open method with success message', (done) => {
      const action = EntityActions.UsersActions.DeleteUserSuccess({
        successMessage,
        id: 1,
      });

      actions$ = of(action);

      effects.appSuccessNotifications$.subscribe(() => {
        expect(notificationService.open).toHaveBeenCalledWith(successMessage);
        done();
      });
    });
  });
});
