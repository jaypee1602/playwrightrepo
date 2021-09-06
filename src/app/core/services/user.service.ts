import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService } from '@app/core/services/utils.service';

import { User } from '@app/core/models';
import { getUsersAll, getUsersIsLoading } from '@app/core/entities';
import { UsersActions } from '@app/core/entities/users';
import { getMyUser, getMyUserIsLoading } from '@app/core/store/my-user';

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

  createUserWithRightsCloning(user: Partial<User>, cloneRightsFromUserId: number): void {
    this.store.dispatch(UsersActions.CreateUserWithRightsCloning({ user, cloneRightsFromUserId }));
  }

  getUsersEmails(userIds: number[]): string {
    return this.users ? this.utilsService.getUsersEmails(userIds, this.users) : '';
  }

  getUsersAsObservable(): Observable<User[]> {
    return this.user$.pipe(filter((users) => !!users.length));
  }

  getUsersNamesAsObservable(userIds: number[]): Observable<string> {
    return this.user$.pipe(
      filter((users) => !!users.length),
      map((users) => this.utilsService.getUsersNames(userIds, users)),
    );
  }

  getUsersEmailsArrayAsObservable(userIds: number[]): Observable<string[]> {
    return this.user$.pipe(
      filter((users) => !!users.length),
      map((users) =>
        userIds.map((id) => {
          const user = users.find((item) => item.id === id);
          return user && user.email;
        }),
      ),
    );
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
}
