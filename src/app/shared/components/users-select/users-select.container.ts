import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { UserService } from '@app/shared/services/local/user.service';
import { User, UserRights } from '@app/shared/models';
import { MatFormFieldAppearance } from '@angular/material/form-field';

@Component({
  selector: 'do-users-select-container',
  templateUrl: './users-select.container.html',
})
export class UsersSelectContainerComponent {
  users$: Observable<User[]>;

  isLoading$: Observable<boolean>;

  @Input() selectedUserIds: number[];

  @Input() title: string;

  @Input() multiple: boolean;

  @Input() openChanges: Subject<string>;

  @Input() isEmptyValue: boolean;

  @Input() appearance: MatFormFieldAppearance;

  @Input() usersRights: UserRights[];

  @Input() exceptionUserIds: number[];

  @Input() showWithoutAdminUsers = false;

  @Output() selectUsers = new EventEmitter<User[] | User>();

  constructor(private readonly userService: UserService) {
    this.users$ = this.userService.user$;
    this.isLoading$ = this.userService.isLoading$;
  }
}
