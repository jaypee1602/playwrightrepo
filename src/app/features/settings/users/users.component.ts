import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { getMyUserRightsIsLoading, isMyUserAdmin } from '@app/core/store/my-user';
import { ActivatedRoute } from '@angular/router';
import { User } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-users',
  templateUrl: './users.component.html',
})
export class UsersComponent {
  users: User[] = [];

  isLoadingUsers$: Observable<boolean>;

  selectedUser: User;

  paramSelectedUserId: number;

  filterUsersValue: string;

  isUserAdmin$: Observable<boolean>;

  isLoadingUserRights$: Observable<boolean>;

  isLoadingMyUser$: Observable<boolean>;

  constructor(
    private readonly store: Store<State>,
    private readonly confirmDialogService: ConfirmDialogService,
    private readonly route: ActivatedRoute,
    private readonly userService: UserService,
  ) {
    this.isLoadingMyUser$ = this.userService.isLoadingMyUser$;
    this.isLoadingUsers$ = this.userService.isLoadingUsers$;
    this.isLoadingUserRights$ = this.store.select(getMyUserRightsIsLoading);
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);

    this.userService
      .getUsersAsObservable()
      .pipe(untilDestroyed(this))
      .subscribe((users) => {
        this.users = users;
        if (this.paramSelectedUserId) {
          this.selectedUser = this.users.find((item) => item.id === this.paramSelectedUserId);
        }
      });
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.id) {
        this.paramSelectedUserId = Number(params.id);
        this.selectedUser = this.users.find((item) => item.id === this.paramSelectedUserId);
      }
    });
  }

  onSelectUserForEdit(user: User): void {
    this.selectedUser = user;
  }

  onDeleteUser(user: User): void {
    const { id, processingInformationUnitIds } = user;
    if (processingInformationUnitIds && processingInformationUnitIds.length) {
      this.confirmDialogService
        .openWithLink('views.dialogues.deleteUserWithLink', {
          linkText: 'views.dialogues.deleteUserLinkText',
          linkParam: id,
          helpText: '?',
        })
        .subscribe((result) => this.deleteUser(result, id));
    } else {
      this.confirmDialogService
        .open('views.dialogues.deleteUser', undefined, undefined, 'dialog-danger')
        .subscribe((result) => this.deleteUser(result, id));
    }
  }

  deleteUser(result: boolean | void, id: number): void {
    if (result) {
      this.userService.delete(id);
      this.checkDeletedUser(id);
    }
  }

  checkDeletedUser(id: number): void {
    if (this.selectedUser && this.selectedUser.id === id) {
      this.selectedUser = null;
    }
  }

  onUpsertUser(data: { user: Partial<User>; cloneRightsFromUserId: number }): void {
    const { user, cloneRightsFromUserId } = data;
    if (cloneRightsFromUserId) {
      this.userService.createUserWithRightsCloning(user, cloneRightsFromUserId);
    } else {
      this.userService.update(user);
    }
  }

  onResetForm(): void {
    this.selectedUser = null;
    this.paramSelectedUserId = null;
  }

  applyFilter(filterValue: string): void {
    this.filterUsersValue = filterValue.trim().toLowerCase();
  }
}
