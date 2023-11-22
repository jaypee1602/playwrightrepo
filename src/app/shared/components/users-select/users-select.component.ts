import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { User, UserRights, UserRole } from '@app/shared/models';
import { FilterSelectNames } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatFormFieldAppearance } from '@angular/material/form-field';

@UntilDestroy()
@Component({
  selector: 'do-users-select',
  templateUrl: './users-select.component.html',
})
export class UsersSelectComponent {
  filterSelectNames = FilterSelectNames;

  @ViewChild('select') select;

  @Input() users: User[];

  @Input() isLoading: boolean;

  @Input() selectedUserIds: number[];

  @Input() title: string;

  @Input() multiple: boolean;

  @Input() isEmptyValue: boolean;

  @Input() appearance: MatFormFieldAppearance;

  @Input() exceptionUserIds: number[];

  @Input() showWithoutAdminUsers = false;

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.user) {
          this.select.open();
        }
      });
    }
  }

  @Input() usersRights: UserRights[] = [];

  @Output() selectUsers = new EventEmitter<User[] | User>();

  get filteredUsersList(): User[] {
    const isExceptionUser = (user: User) => !this.exceptionUserIds?.includes(user.id);

    if (this.showWithoutAdminUsers) {
      return this.users?.filter((user) => {
        if (isExceptionUser(user)) {
          return false;
        }

        const userRights = this.usersRights.find((right) => right.userId === user.id);
        return !userRights?.roles.includes(UserRole.ADMIN);
      });
    }

    return this.users?.filter((user) => isExceptionUser(user));
  }

  onSelectUsers(userIds: number[] | number): void {
    let users: User[] | User;
    if (this.multiple && Array.isArray(userIds)) {
      users = userIds.map((id) => this?.users.find((item) => item.id === id));
    } else {
      users = this.users.find((item) => item.id === userIds);
    }
    this.selectUsers.emit(users);
  }
}
