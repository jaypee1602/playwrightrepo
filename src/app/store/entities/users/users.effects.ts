import { Injectable } from '@angular/core';
import { State, User, UserRights } from '@app/shared/models';
import { UsersApiService } from '@app/shared/services/api';
import { MyUserRightsLoadSuccess, getMyUser } from '@app/store/my-user';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store, select } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { forkJoin, of } from 'rxjs';
import { catchError, concatMap, map, mergeMap, switchMap } from 'rxjs/operators';
<<<<<<< HEAD
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { State, UserRights } from '@app/shared/models';
import { UsersApiService } from '@app/shared/services/api';
=======
>>>>>>> origin/WEB-607
import { UsersActions } from './users.actions';

@Injectable()
export class UsersEffects {
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UsersLoad),
      switchMap(() => this.usersApiService.getAllUsers()),
      map((users) => UsersActions.UsersLoadSuccess({ users })),
      catchError((error) => of(UsersActions.UsersLoadFail({ error }))),
    ),
  );

  loadUsersRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.BatchUsersRightsLoad),
      switchMap(() => this.usersApiService.getBatchUsersRights()),
      map((rightsForUsers) => UsersActions.BatchUsersRightsLoadSuccess({ rightsForUsers })),
      catchError((error) => of(UsersActions.BatchUsersRightsLoadFail({ error }))),
    ),
  );

  loadUsersRightsWithIds$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.FetchUsersRightsWithIds),
      switchMap((payload) => this.usersApiService.getUsersRightsWithIds(payload.usersIds)),
      map((rightsForUsers) => UsersActions.FetchUsersRightsWithIdsSuccess({ rightsForUsers })),
      catchError((error) => of(UsersActions.FetchUsersRightsWithIdsFail({ error }))),
    ),
  );

  updateUsersRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.BatchUsersRightsUpdate),
      switchMap((payload) =>
        this.usersApiService.updateBatchUsersRights(payload.rightsForUsers).pipe(
          map((rightsForUsers) => UsersActions.BatchUsersRightsUpdateSuccess({ rightsForUsers })),
          catchError((error) => of(UsersActions.BatchUsersRightsUpdateFail({ error }))),
        ),
      ),
    ),
  );

  updateUserRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UpdateUserRights),
      switchMap(({ userRights }) =>
        this.usersApiService.updateUserRights(userRights).pipe(
          map((rightsForUser: UserRights) => UsersActions.UpdateUserRightsSuccess({ rightsForUser })),
          catchError((error) => of(UsersActions.UpdateUserRightsFail({ error }))),
        ),
      ),
    ),
  );

  fetchSingleUserRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.FetchSingleUserRights),
      switchMap(({ userId }) => this.usersApiService.getUserRights(userId)),
      map((userRights: UserRights) => UsersActions.FetchSingleUserRightsSuccess({ userRights })),
      catchError((error) => of(UsersActions.FetchSingleUserRightsFail({ error }))),
    ),
  );

  upsertUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UpsertUser),
      switchMap(({ user }) =>
        this.usersApiService.upsertUser(user).pipe(
          map((newUser) => UsersActions.UpsertUserSuccess({ user: newUser })),
          catchError((error) => of(UsersActions.UpsertUserFail({ error }))),
        ),
      ),
    ),
  );

  UpsertBatchUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UpsertBatchUser),
      map(({ users }) => {
        return users.map((user) => this.usersApiService.upsertUser(user));
      }),
      mergeMap((users) => {
        return forkJoin(users).pipe(
          map((newUsers) => UsersActions.UpsertBatchUserSuccess({ users: newUsers })),
          catchError((error) => of(UsersActions.UpsertUserFail({ error }))),
        );
      }),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.DeleteUser),
      switchMap(({ id }) =>
        this.usersApiService.deleteUser(id).pipe(
          map(() =>
            UsersActions.DeleteUserSuccess({
              id,
              successMessage: this.translate.instant('views.notifications.user.removed'),
            }),
          ),
          catchError((error) => of(UsersActions.DeleteUserFail({ error }))),
        ),
      ),
    ),
  );

  createUserWithRightsCloning$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.CreateUserWithRightsCloning),
      switchMap(({ user, cloneRightsFromUserId }) =>
        this.usersApiService.getUserRights(cloneRightsFromUserId).pipe(
          concatMap((userRightsForClone) =>
            this.usersApiService.upsertUser({ userRightsDTO: userRightsForClone, ...user }).pipe(
              map((newUser) => UsersActions.CreateUserWithRightsCloningSuccess({ user: newUser })),
              catchError((error) => of(UsersActions.CreateUserWithRightsCloningFail({ error }))),
            ),
          ),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private store: Store<State>,
    private usersApiService: UsersApiService,
    private translate: TranslateService,
  ) {}
}
