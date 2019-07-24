import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {User} from '@app/core/models';

@Component({
  selector: 'do-users-select',
  templateUrl: './users-select.component.html',
  styleUrls: ['./users-select.component.scss']
})
export class UsersSelectComponent implements OnInit {

  @Input() users: User[];
  @Input() isLoading: boolean;
  @Input() selectedUsersId: number[];

  @Output()
  onSelectUsers = new EventEmitter<User>();

  constructor() {
  }

  ngOnInit() {
  }

  selectUsers(users) {
    this.onSelectUsers.emit(users.value);
  }

}
