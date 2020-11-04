import { UserService } from '@app/core/services/user.service';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {Observable, Subscription} from 'rxjs';
import {User} from '@app/core/models';
import {getUserRightsIsLoading, isUserAdmin} from '@app/core/store/user';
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
    private readonly store: Store<State>,
    private readonly confirmDialogService: ConfirmDialogService,
    private readonly route: ActivatedRoute,
    private readonly userService: UserService
  ) {
    this.isLoadingMyUser$ = this.userService.isLoadingMyUser$;
    this.isLoadingUsers$ = this.userService.isLoadingUsers$;
    this.isLoadingUserRights$ = this.store.select(getUserRightsIsLoading);
    this.isUserAdmin$ = this.store.select(isUserAdmin);

    const usersSubscription = this.userService.getUsersAsObservable().subscribe(users => {
      this.users = users;
      if (this.paramSelectedUserId) {
        this.selectedUser = this.users.find(item => item.id === this.paramSelectedUserId);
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

  ngOnInit() {}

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
      this.userService.delete(id);
      this.checkDeletedUser(id);
    }
  }

  checkDeletedUser(id) {
    if (this.selectedUser && this.selectedUser.id === id) {
      this.selectedUser = null;
    }
  }

  onUpsertUser(user) {
    this.userService.update(user);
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
