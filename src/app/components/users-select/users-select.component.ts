import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {Subject} from 'rxjs';
import {User} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-users-select',
  templateUrl: './users-select.component.html'
})
export class UsersSelectComponent implements OnInit {

  filterSelectNames = FilterSelectNames;

  @ViewChild('select', {static: false}) select;

  @Input() users: User[];
  @Input() isLoading: boolean;
  @Input() selectedUserIds: number[];
  @Input() title: string;
  @Input() multiple: boolean;

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges
        .pipe(untilDestroyed(this))
        .subscribe(name => {
          if (name === this.filterSelectNames.user) {
            this.select.open();
          }
        });
    }
  }

  @Output() onSelectUsers = new EventEmitter<User>();

  constructor() {
  }

  ngOnInit() {
  }

  selectUsers(userIds) {
    const users = userIds.map(id => this.users && this.users.find(item => item.id === id));
    this.onSelectUsers.emit(users);
  }

}
