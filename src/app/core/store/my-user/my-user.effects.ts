import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, catchError, concatMap, switchMap } from 'rxjs/operators';
import { ApiService } from '@app/core/services/api.service';
import { of } from 'rxjs';
import { UserRights, UserSettings } from '@app/core/models';
import * as MyUserActions from './my-user.actions';

@Injectable()
export class MyUserEffects {
  loadMyUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserLoad),
      concatMap(() => this.apiService.getMyUser()),
      map((user) => MyUserActions.MyUserLoadSuccess({ user })),
      catchError((error) => of(MyUserActions.MyUserLoadFail({ error }))),
    ),
  );

  getUserRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserRightsLoad),
      switchMap(({ user }) => this.apiService.getUserRights(user.id)),
      map((userRights: UserRights) => MyUserActions.MyUserRightsLoadSuccess({ userRights })),
      catchError((error) => of(MyUserActions.MyUserRightsLoadFail({ error }))),
    ),
  );

  getUserSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserSettingsLoad),
      switchMap(() => this.apiService.getAllUserSettings()),
      map((userSettings: UserSettings) => MyUserActions.MyUserSettingsLoadSuccess({ userSettings })),
      catchError((error) => of(MyUserActions.MyUserSettingsLoadFail({ error }))),
    ),
  );

  updateUserSettings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserSettingsUpdate),
      switchMap(({ userSettings }) =>
        this.apiService.setAllUserSettings(userSettings).pipe(
          map((newUserSettings: UserSettings) =>
            MyUserActions.MyUserSettingsUpdateSuccess({ userSettings: newUserSettings }),
          ),
          catchError((error) => of(MyUserActions.MyUserSettingsUpdateFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}
