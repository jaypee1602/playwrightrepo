import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { User, UserRole } from '@app/core/models';
import { Store } from '@ngrx/store';
import { UsersActions, UsersState } from '@app/core/entities/users';
import { getUserRightsById } from '@app/core/entities';
import { TranslateService } from '@ngx-translate/core';

@UntilDestroy()
@Component({
  selector: 'do-users-roles',
  templateUrl: './users-roles.component.html',
  styleUrls: ['./users-roles.component.scss'],
})
export class UsersRolesComponent {
  userRoles = [
    {
      id: UserRole.USER_ADMIN,
      name: this.translateService.instant('views.permissions.userAdmin'),
    },
    {
      id: UserRole.REFOBJECT_ADMIN,
      name: this.translateService.instant('views.permissions.refObjectAdmin'),
    },
    {
      id: UserRole.WORKSPACE_ADMIN,
      name: this.translateService.instant('views.permissions.workspaceAdmin'),
    },
  ];

  selectedUserId: number;

  currentUserRoles: string[];

  constructor(private store: Store<UsersState>, private translateService: TranslateService) {}

  onSelectUser(user: User): void {
    this.selectedUserId = user?.id;
    // On the users rights page there is request to get all users rights and we just get rights from store
    this.store
      .select(getUserRightsById, this.selectedUserId)
      .pipe(untilDestroyed(this))
      .subscribe((userRights) => {
        if (userRights) {
          this.currentUserRoles = userRights.roles;
        }
      });
  }

  onSaveUserRoles(): void {
    const userRights = { userId: this.selectedUserId, roles: this.currentUserRoles };
    this.store.dispatch(UsersActions.UpdateUserRights({ userRights }));
  }
}
