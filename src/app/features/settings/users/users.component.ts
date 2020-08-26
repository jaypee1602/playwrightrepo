import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ConfirmDialogService} from '@app/core/services';
import {UsersActions} from '@app/core/entities/users';
import {getUsersIsLoading, getUsersAll, EntityActions} from '@app/core/entities';
import {Observable, Subscription} from 'rxjs';
import {User} from '@app/core/models';
import {getMyUserIsLoading, getUserRightsIsLoading, isUserAdmin} from '@app/core/store/user';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'do-users',
  templateUrl: './users.component.html'
})
export class UsersComponent implements OnInit, OnDestroy {

  users: User[] = [];
  isLoadingUsers$: Observable<boolean>;
  selectedUser: User;
  paramSelectedUserId: number;
  filterUsersValue: string;
  isUserAdmin$: Observable<boolean>;
  isLoadingUserRights$: Observable<boolean>;
  isLoadingMyUser$: Observable<boolean>;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private route: ActivatedRoute
  ) {
    this.isLoadingMyUser$ = this.store.select(getMyUserIsLoading);
    this.isLoadingUserRights$ = this.store.select(getUserRightsIsLoading);
    this.isUserAdmin$ = this.store.select(isUserAdmin);
    this.isLoadingUsers$ = this.store.select(getUsersIsLoading);
    const usersSubscription = this.store.select(getUsersAll).subscribe(users => {
      if (users && users.length) {
        this.users = users;
        if (this.paramSelectedUserId) {
          this.selectedUser = this.users.find(item => item.id === this.paramSelectedUserId);
        }
      }
    });
    const routeSubscription = this.route.queryParams.subscribe(params => {
      if (params.id) {
        this.paramSelectedUserId = Number(params.id);
        this.selectedUser = this.users.find(item => item.id === this.paramSelectedUserId);
      }
    });
    this.subscription.add(usersSubscription).add(routeSubscription);
  }

  ngOnInit() {
    this.store.dispatch(UsersActions.UsersLoad());
  }

  onSelectUserForEdit(user) {
    this.selectedUser = user;
  }

  onDeleteUser(user: User) {
    const {id, processingInformationUnitIds} = user;
    if (processingInformationUnitIds && processingInformationUnitIds.length) {
      this.confirmDialogService
        .openWithLink(
          'De you really want to delete the user with',
          {linkText: 'processing information units', linkParam: id, helpText: '?'}
        )
        .subscribe(result => this.deleteUser(result, id));
    } else {
      this.confirmDialogService
        .open('Wollen Sie den Nutzer wirklich löschen?')
        .subscribe(result => this.deleteUser(result, id));
    }
  }

  deleteUser(result: boolean, id: number) {
    if (result) {
      this.store.dispatch(EntityActions.UsersActions.DeleteUser({id}));
      this.checkDeletedUser(id);
    }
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
    this.paramSelectedUserId = null;
  }

  applyFilter(filterValue) {
    this.filterUsersValue = filterValue.trim().toLowerCase();
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
