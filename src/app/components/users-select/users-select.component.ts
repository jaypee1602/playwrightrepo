import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { User } from '@app/core/models';
import { FilterSelectNames } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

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

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
        if (name === this.filterSelectNames.user) {
          this.select.open();
        }
      });
    }
  }

  @Output() selectUsers = new EventEmitter<User[] | User>();

  onSelectUsers(userIds) {
    let users: User[] | User;
    if (this.multiple) {
      users = userIds.map((id) => this.users && this.users.find((item) => item.id === id));
    } else {
      users = this.users.find((item) => item.id === userIds);
    }
    this.selectUsers.emit(users);
  }
}
