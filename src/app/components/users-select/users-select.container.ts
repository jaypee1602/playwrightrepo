import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Observable, Subject} from 'rxjs';
import {User} from '@app/core/models';
import {Store} from '@ngrx/store';
import {getUsersAll, getUsersIsLoading} from '@app/core/entities';
import {UsersState, UsersActions} from '@app/core/entities/users';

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

  constructor(private store: Store<UsersState>) {
    this.users$ = this.store.select(getUsersAll);
    this.isLoading$ = this.store.select(getUsersIsLoading);
  }

  ngOnInit() {
    this.store.dispatch(UsersActions.UsersLoad());
  }
}
