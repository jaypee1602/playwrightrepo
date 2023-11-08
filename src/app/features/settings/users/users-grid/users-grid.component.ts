import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { User } from '@app/shared/models';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-users-grid',
  templateUrl: './users-grid.component.html',
})
export class UsersGridComponent {
  dataSource: MatTableDataSource<User>;

  selectedRowIndex = -1;

  displayedColumns = ['firstName', 'lastName', 'email', 'editColumn', 'deleteColumn'];

  _canManageUsers = true;

  @Input() set users(users: User[]) {
    if (users) {
      this.initTable(users);
    }
  }

  @Input() set selectedUserId(selectedUserId: number) {
    this.selectedRowIndex = selectedUserId;
  }

  @Input() set filter(filterValue: string) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter = filterValue || '';
  }

  @Input() set canManageUsers(canManageUsers: boolean) {
    if (!canManageUsers) {
      this._canManageUsers = false;
      this.displayedColumns = ['firstName', 'lastName', 'email'];
    }
  }

  @Output() selectUserForEdit = new EventEmitter<User>();

  @Output() deleteUser = new EventEmitter<User>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(users: User[]): void {
    this.dataSource = new MatTableDataSource<User>(users);
    this.dataSource.sort = this.sort;
  }

  onSelectUser(user: User): void {
    this.selectUserForEdit.emit(user);
    this.selectedRowIndex = user.id;
  }

  onDeleteUser(user: User): void {
    this.deleteUser.emit(user);
  }
}
