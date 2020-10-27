import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, filter } from 'rxjs/operators';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UtilsService } from '@app/core/services';

import { User } from '@app/core/models/user.model';
import { getUsersAll, getUsersIsLoading } from '@app/core/entities';
import { UsersActions } from '@app/core/entities/users';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  users: User[] = null;
  user$: BehaviorSubject<User[]> = new BehaviorSubject(null);

  isLoading: boolean = null;
  isLoading$: Observable<boolean> = null;


  constructor(
    private utilsService: UtilsService,
    private store: Store<State>
  ) {
    this.load();
    this.store.select(getUsersAll).subscribe(users => {
      this.users = users;
      this.user$.next(users);
    });

    this.isLoading$ = this.store.select(getUsersIsLoading);
    this.store.select(getUsersIsLoading).subscribe(isLoading => this.isLoading = isLoading);
  }

  load() {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  getUsersNames(userIds: number[]) {
    return this.users ? this.utilsService.getUsersNames(userIds, this.users) : '';
  }

  getUsersNamesArrayAsObservable(userIds: number[]) {
    return this.user$.pipe(
      filter(users => !!users.length),
      map(users => userIds.map(id => {
          const user = users.find(item => item.id === id);
          return user && user.username;
        })
      )
    );
  }

  getUsersNameAsObservable(userId: number) {
    return this.user$.pipe(map(users => {
        const user = users.find(item => item.id === userId);
        return user ? user.username : null;
    }));
  }

  getUserName(userId: number) {
    const user = this.users.find(item => item.id === userId);
    return user ? user.username : null;
  }
}
