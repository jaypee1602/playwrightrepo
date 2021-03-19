import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, catchError, concatMap, switchMap } from 'rxjs/operators';
import { ApiService } from '@app/core/services/api.service';
import { of } from 'rxjs';
import { UserRights, UserSettings } from '@app/core/models';
import * as UserActions from './user.actions';

@Injectable()
export class UserEffects {
  loadMyUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.MyUserLoad),
      concatMap(() => this.apiService.getMyUser()),
      map((user) => UserActions.MyUserLoadSuccess({ user })),
      catchError((error) => of(UserActions.MyUserLoadFail({ error }))),
    ),
  );

  getUserRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.UserRightsLoad),
      switchMap(({ user }) => this.apiService.getUserRights(user.id)),
      map((userRights: UserRights) =>
        UserActions.UserRightsLoadSuccess({ userRights }),
      ),
      catchError((error) => of(UserActions.UserRightsLoadFail({ error }))),
    ),
  );

  getUserSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.UserSettingsLoad),
      switchMap(() => this.apiService.getAllUserSettings()),
      map((userSettings: UserSettings) =>
        UserActions.UserSettingsLoadSuccess({ userSettings }),
      ),
      catchError((error) => of(UserActions.UserSettingsLoadFail({ error }))),
    ),
  );

  updateUserSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.UserSettingsUpdate),
      switchMap(({ userSettings }) =>
        this.apiService.setAllUserSettings(userSettings),
      ),
      map((userSettings: UserSettings) =>
        UserActions.UserSettingsUpdateSuccess({ userSettings }),
      ),
      catchError((error) => of(UserActions.UserSettingsUpdateFail({ error }))),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}
