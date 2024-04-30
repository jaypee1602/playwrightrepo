import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { BankAccount, State, User, UserPermissionsEnum, UserRights } from '@app/shared/models';
import { UtilsService } from '@app/shared/services/local/utils.service';
import { Store } from '@ngrx/store';

import { REF_OBJECT_PERMISSIONS_LIST } from '@app/shared/constants';
import {
  FetchSingleUserRights,
  UpdateUserRights,
  UsersActions,
  getRightsIsLoading,
  getUserRightsById,
  getUsersAll,
  getUsersIsLoading,
  userUpdateLoading,
} from '@app/store/entities/users';
import { getMyUser, getMyUserIsLoading } from '@app/store/my-user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  users: User[] = null;

  user$: BehaviorSubject<User[]> = new BehaviorSubject(null);

  myUser: User = null;

  myUser$: BehaviorSubject<User> = new BehaviorSubject(null);

  isLoadingMyUser$: BehaviorSubject<boolean> = new BehaviorSubject(null);

  isLoadingUsers$: BehaviorSubject<boolean> = new BehaviorSubject(null);

  isLoading: boolean = null;

  isLoading$: Observable<boolean> = null;

  isUserUpdateLoading$ = this.store.select(userUpdateLoading);

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
  ) {
    this.load();
    this.store.select(getUsersAll).subscribe((users) => {
      this.users = users;
      this.user$.next(users);
    });
    this.store.select(getMyUser).subscribe((myUser) => {
      this.myUser = myUser;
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

  fetchSingleUserRightsWithId(userId: number): void {
    this.store.dispatch(FetchSingleUserRights({ userId }));
  }

  createUserWithRightsCloning(user: Partial<User>, cloneRightsFromUserId: number): void {
    this.store.dispatch(UsersActions.CreateUserWithRightsCloning({ user, cloneRightsFromUserId }));
  }

  getUserRights(): void {
    this.store.dispatch(UsersActions.BatchUsersRightsLoad());
  }

  getUserRightsWithIds(usersIds: number[]): void {
    const { myUser } = this;

    if (!usersIds.includes(myUser?.id)) {
      usersIds.push(myUser?.id);
    }
    this.store.dispatch(UsersActions.FetchUsersRightsWithIds({ usersIds }));
  }

  getUserRightsWithIds(usersIds: number[]): void {
    const { myUser } = this;

    if (!usersIds.includes(myUser?.id)) {
      usersIds.push(myUser?.id);
    }
    this.store.dispatch(UsersActions.FetchUsersRightsWithIds({ usersIds }));
  }

  updateUserRights(userRights: UserRights): void {
    this.store.dispatch(UpdateUserRights({ userRights }));
  }

  selectUserRightsById(userId: number): Observable<UserRights> {
    return this.store.select(getUserRightsById(userId));
  }

  selectRightsLoadingState(): Observable<boolean> {
    return this.store.select(getRightsIsLoading);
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

  userRightsRefObject(
    userRights: UserRights[],
    selectedUserIds: number[],
    refObjectId: number,
    removedUserIds: number[],
  ) {
    return userRights
      ?.map((userRight) => {
        if (selectedUserIds?.includes(userRight.userId)) {
          if (!userRight.refObjectRights.some((item) => item.refObjectId === refObjectId)) {
            // eslint-disable-next-line no-param-reassign
            userRight.refObjectRights = [...userRight.refObjectRights, { permissions: [], refObjectId }];
          }

          userRight.refObjectRights = userRight.refObjectRights // eslint-disable-line no-param-reassign
            .map((refObjectRight) => {
              if (refObjectRight.refObjectId === refObjectId) {
                refObjectRight.permissions = [...REF_OBJECT_PERMISSIONS_LIST]; // eslint-disable-line no-param-reassign
              }
              return refObjectRight;
            });
        } else if (removedUserIds?.includes(userRight.userId)) {
          // eslint-disable-next-line no-param-reassign
          userRight.refObjectRights =
            userRight.refObjectRights?.filter((right) => right.refObjectId !== refObjectId) || [];
        }
        return userRight;
      })
      ?.filter((userRight) => [...selectedUserIds, ...removedUserIds].includes(userRight.userId));
  }

  userRightsBank(
    userRights: UserRights[],
    userIds: number[],
    usersWithPermissions: Record<string, BankAccount[]>,
  ): UserRights[] {
    return userRights
      .map((userRight) => {
        if (userIds.includes(userRight.userId)) {
          const userPermissions = usersWithPermissions[userRight.userId];
          if (userPermissions) {
            // eslint-disable-next-line no-param-reassign
            userRight.paymentAccountRights = userPermissions.map((bankAccount) => {
              return {
                paymentAccountId: bankAccount.id,
                paymentAccountType: bankAccount.accountType,
                permissions: [UserPermissionsEnum.READ],
              };
            });
          } else {
            // eslint-disable-next-line no-param-reassign
            userRight.paymentAccountRights = [];
          }
        }
        return userRight;
      })
      .filter((right) => userIds?.includes(right.userId));
  }
}
