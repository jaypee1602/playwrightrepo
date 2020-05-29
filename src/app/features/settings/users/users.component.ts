import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ConfirmDialogService} from '@app/core/services';
import {UsersActions} from '@app/core/entities/users';
import {getUsersIsLoading, getUsersAll, EntityActions} from '@app/core/entities';
import {Observable} from 'rxjs';
import {User} from '@app/core/models';
import {getMyUserIsLoading, getUserRightsIsLoading, isUserAdmin} from '@app/core/store/user';

@Component({
  selector: 'do-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {

  users$: Observable<User[]>;
  isLoadingUsers$: Observable<boolean>;
  selectedUser: User;
  filterUsersValue: string;
  isUserAdmin$: Observable<boolean>;
  isLoadingUserRights$: Observable<boolean>;
  isLoadingMyUser$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.isLoadingMyUser$ = this.store.select(getMyUserIsLoading);
    this.isLoadingUserRights$ = this.store.select(getUserRightsIsLoading);
    this.isUserAdmin$ = this.store.select(isUserAdmin);
    this.users$ = this.store.select(getUsersAll);
    this.isLoadingUsers$ = this.store.select(getUsersIsLoading);
  }

  ngOnInit() {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  onSelectUserForEdit(user) {
    this.selectedUser = user;
  }

  onDeleteUser(id) {
    this.confirmDialogService
      .open('Wollen Sie den Nutzer wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(EntityActions.UsersActions.DeleteUser({id}));
          this.checkDeletedUser(id);
        }
      });
  }

  checkDeletedUser(id) {
    if (this.selectedUser && this.selectedUser.id === id) {
      this.selectedUser = null;
    }
  }

  onUpsertUser(user) {
    this.store.dispatch(EntityActions.UsersActions.UpsertUser({user}));
  }

  onResetForm() {
    this.selectedUser = null;
  }

  applyFilter(filterValue) {
    this.filterUsersValue = filterValue.trim().toLowerCase();
  }

}
