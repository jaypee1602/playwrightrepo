import { Injectable } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { catchError, concatMap, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { select, Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { getMyUser } from '@app/core/store/user';
import * as UserActions from '@app/core/store/user/user.actions';
import { UserRights } from '@app/core/models';
import { UsersActions } from './users.actions';

@Injectable()
export class UsersEffects {
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UsersLoad),
      switchMap(() => this.apiService.getAllUsers()),
      map((users) => UsersActions.UsersLoadSuccess({ users })),
      catchError((error) => of(UsersActions.UsersLoadFail({ error }))),
    ),
  );

  loadUsersRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.BatchUsersRightsLoad),
      switchMap((payload) => this.apiService.getBatchUsersRights(payload.users)),
      map((rightsForUsers) => UsersActions.BatchUsersRightsLoadSuccess({ rightsForUsers })),
      catchError((error) => of(UsersActions.BatchUsersRightsLoadFail({ error }))),
    ),
  );

  updateUsersRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.BatchUsersRightsUpdate),
      switchMap((payload) =>
        this.apiService.updateBatchUsersRights(payload.rightsForUsers).pipe(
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
        this.apiService.updateUserRights(userRights).pipe(
          map((rightsForUser: UserRights) => UsersActions.UpdateUserRightsSuccess({ rightsForUser })),
          catchError((error) => of(UsersActions.UpdateUserRightsFail({ error }))),
        ),
      ),
    ),
  );

  updateMyUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.BatchUsersRightsUpdateSuccess),
      mergeMap(({ rightsForUsers }) =>
        this.store.pipe(
          select(getMyUser),
          map((myUser: any) => [myUser, rightsForUsers]),
        ),
      ),
      map(([myUser, rightsForUsers]) => {
        const userRights = rightsForUsers.find((rights: UserRights) => rights.userId === myUser.id);
        if (!userRights) {
          return null;
        }
        return UserActions.UserRightsLoadSuccess({ userRights });
      }),
    ),
  );

  upsertUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.UpsertUser),
      switchMap(({ user }) =>
        this.apiService.upsertUser(user).pipe(
          map((newUser) => UsersActions.UpsertUserSuccess({ user: newUser })),
          catchError((error) => of(UsersActions.UpsertUserFail({ error }))),
        ),
      ),
    ),
  );

  deleteUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.DeleteUser),
      switchMap(({ id }) =>
        this.apiService.deleteUser(id).pipe(
          map(() =>
            UsersActions.DeleteUserSuccess({
              id,
              successMessage: 'User removed successfully',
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
      switchMap(({ user, cloneRightsFromUserId }) => {
        return forkJoin([
          this.apiService.upsertUser(user),
          this.apiService.getUserRights(cloneRightsFromUserId),
        ]).pipe(
          concatMap(([newUser, userRightsForClone]) =>
            this.apiService.updateUserRights({ ...userRightsForClone, userId: newUser.id }).pipe(
              map(() => UsersActions.CreateUserWithRightsCloningSuccess({ user: newUser })),
              catchError((error) => of(UsersActions.CreateUserWithRightsCloningFail({ error }))),
            ),
          ),
        );
      }),
    ),
  );

  constructor(private actions$: Actions, private store: Store<State>, private apiService: ApiService) {}
}
