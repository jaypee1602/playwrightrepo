import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { UtilsService } from '@app/shared/services/local/utils.service';
import { State, User, UserRights } from '@app/shared/models';
import { Store } from '@ngrx/store';

import { RIGHTS_FOR_PRE_ASCERTAINMENT, USER_RIGHTS } from '@app/shared/constants';
import { getUsersAll, getUsersIsLoading, UsersActions, userUpdateLoading } from '@app/store/entities/users';
import { getMyUser, getMyUserIsLoading } from '@app/store/my-user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = null;

  user$: BehaviorSubject<User[]> = new BehaviorSubject(null);

  myUser$: BehaviorSubject<User> = new BehaviorSubject(null);

  isLoadingMyUser$: BehaviorSubject<boolean> = new BehaviorSubject(null);

  isLoadingUsers$: BehaviorSubject<boolean> = new BehaviorSubject(null);

  isLoading: boolean = null;

  isLoading$: Observable<boolean> = null;

  isUserUpdateLoading$ = this.store.select(userUpdateLoading);

  constructor(private utilsService: UtilsService, private store: Store<State>) {
    this.load();
    this.store.select(getUsersAll).subscribe((users) => {
      this.users = users;
      this.user$.next(users);
    });
    this.store.select(getMyUser).subscribe((myUser) => {
      this.myUser$.next(myUser);
    });
    this.isLoading$ = this.store.select(getUsersIsLoading);
    this.store.select(getUsersIsLoading).subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
    this.store.select(getMyUserIsLoading).subscribe((isLoadingMyUser) => {
      this.isLoadingMyUser$.next(isLoadingMyUser);
    });
    this.store.select(getUsersIsLoading).subscribe((isLoadingUsers) => {
      this.isLoadingUsers$.next(isLoadingUsers);
    });
  }

  load(): void {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  delete(id: number): void {
    this.store.dispatch(UsersActions.DeleteUser({ id }));
  }

  update(user: Partial<User>): void {
    this.store.dispatch(UsersActions.UpsertUser({ user }));
  }

  updateBatch(users: Partial<User>[]): void {
    this.store.dispatch(UsersActions.UpsertBatchUser({ users }));
  }

  createUserWithRightsCloning(user: Partial<User>, cloneRightsFromUserId: number): void {
    this.store.dispatch(UsersActions.CreateUserWithRightsCloning({ user, cloneRightsFromUserId }));
  }

  getUserRights(): void {
    const { users } = this;
    this.store.dispatch(UsersActions.BatchUsersRightsLoad({ users }));
  }

  getUsersEmails(userIds: number[]): string {
    return this.users ? this.utilsService.getUsersEmails(userIds, this.users) : '';
  }

  getUsersAsObservable(): Observable<User[]> {
    return this.user$.pipe(filter((users) => !!users.length));
  }

  getUsersNameAsObservable(userId: number): Observable<string> {
    return this.user$.pipe(
      map((users) => {
        const user = users.find((item) => item.id === userId);
        return user ? user.username : null;
      }),
    );
  }

  getUserName(userId: number): string {
    const user = this.users.find((item) => item.id === userId);
    return user ? user.username : null;
  }

  userRightsRefObject(userRights: UserRights[], users: number[], refObjectId) {
    return userRights.map((userRight) => {
      if (users.includes(userRight.userId)) {
        userRight.refObjectRights = userRight.refObjectRights // eslint-disable-line no-param-reassign
          .map((refObjectRight) => {
            if (refObjectRight.refObjectId === refObjectId) {
              refObjectRight.permissions = [...RIGHTS_FOR_PRE_ASCERTAINMENT]; // eslint-disable-line no-param-reassign
            }
            return refObjectRight;
          });
      }
      return userRight;
    });
  }

  userRightsBank(userRights: UserRights[], permissionData) {
    permissionData.map((permission) =>
      userRights
        .filter((userRight) => userRight.userId === permission.userId)[0]
        .paymentAccountRights.filter((paymentAccountRight) =>
          permission.accountIds.includes(paymentAccountRight.paymentAccountId),
        )
        .map((item) => {
          item.permissions = [...USER_RIGHTS]; // eslint-disable-line no-param-reassign
          return item;
        }),
    );
    return userRights;
  }
}
