import { UserService } from '@app/core/services/user.service';
import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Observable, Subject} from 'rxjs';
import {User} from '@app/core/models';

@Component({
  selector: 'do-users-select-container',
  templateUrl: './users-select.container.html'
})
export class UsersSelectContainer implements OnInit {

  users$: Observable<User[]>;
  isLoading$: Observable<boolean>;

  @Input() selectedUserIds: number[];
  @Input() title: string;
  @Input() multiple: boolean;
  @Input() openChanges: Subject<any>;

  @Output() onSelectUsers = new EventEmitter<User[]>();

  constructor(
    private readonly userService: UserService,
    ) {
    this.users$ = this.userService.user$;
    this.isLoading$ = this.userService.isLoading$;
  }

  ngOnInit() {
  }
}
