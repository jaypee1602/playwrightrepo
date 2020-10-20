import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {Subject, Subscription} from 'rxjs';
import {User} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';

@Component({
  selector: 'do-users-select',
  templateUrl: './users-select.component.html'
})
export class UsersSelectComponent implements OnInit, OnDestroy {

  filterSelectNames = FilterSelectNames;
  private subscription: Subscription = new Subscription();

  @ViewChild('select', {static: false}) select;

  @Input() users: User[];
  @Input() isLoading: boolean;
  @Input() selectedUserIds: number[];
  @Input() title: string;
  @Input() multiple: boolean;

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      const nameSubscription = openChanges.subscribe(name => {
        if (name === this.filterSelectNames.user) {
          this.select.open();
        }
      });
      this.subscription.add(nameSubscription);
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

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
