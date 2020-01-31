import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ConfirmDialogService} from '@app/core/services';
import {UsersActions} from '@app/core/entities/users';
import {getUsersIsLoading, getUsersAll, EntityActions} from '@app/core/entities';
import {Observable} from 'rxjs';
import {User} from '@app/core/models';

@Component({
  selector: 'do-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit {

  users$: Observable<User[]>;
  isLoading$: Observable<boolean>;
  selectedUser: User;
  filterUsersValue: object;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService
  ) {
    this.store.dispatch(UsersActions.UsersLoad());
    this.users$ = this.store.select(getUsersAll);
    this.isLoading$ = this.store.select(getUsersIsLoading);
  }

  ngOnInit() {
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
