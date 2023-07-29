import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { User, UserRights, UserRole } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { UsersState } from '@app/store/entities/users';
import { getUserRightsById } from '@app/store/entities';

@UntilDestroy()
@Component({
  selector: 'do-users-roles',
  templateUrl: './users-roles.component.html',
  styleUrls: ['./users-roles.component.scss'],
})
export class UsersRolesComponent {
  selectedUserId: number;

  isAdmin: boolean;

  userRoles: UserRole[];

  @Input() lastUserWithAdminRole: UserRights;

  @Output() saveUserRoles = new EventEmitter<UserRights>();

  constructor(private store: Store<UsersState>) {}

  onSelectUser(user: User): void {
    this.selectedUserId = user?.id;
    // On the users rights page there is request to get all users rights and we just get rights from store
    this.store
      .select(getUserRightsById(this.selectedUserId))
      .pipe(untilDestroyed(this))
      .subscribe((userRights: UserRights) => {
        if (userRights) {
          this.userRoles = userRights?.roles as UserRole[];
          this.isAdmin = userRights?.roles?.some((role) => role === UserRole.ADMIN);
        }
      });
  }

  onSaveUserRoles(): void {
    const userRights = {
      userId: this.selectedUserId,
      roles: this.isAdmin ? [UserRole.ADMIN, ...this.userRoles] : [UserRole.READ],
    };
    this.saveUserRoles.emit(userRights);
  }
}
