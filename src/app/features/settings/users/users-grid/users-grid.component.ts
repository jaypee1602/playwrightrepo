import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {User} from '@app/core/models';
import {MatSort, MatTableDataSource} from '@angular/material';

@Component({
  selector: 'do-users-grid',
  templateUrl: './users-grid.component.html'
})
export class UsersGridComponent implements OnInit {

  dataSource: any;
  selectedRowIndex = -1;
  displayedColumns = ['username', 'firstName', 'lastName', 'email', 'editColumn', 'deleteColumn'];
  _canManageUsers = true;

  @Input() set users(users) {
    if (users) {
      this.initTable(users);
    }
  }

  @Input() set selectedUserId(selectedUserId) {
    this.selectedRowIndex = selectedUserId;
  }

  @Input() set filter(filterValue) {
    if (filterValue) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Input() set canManageUsers(canManageUsers: boolean) {
    if (!canManageUsers) {
      this._canManageUsers = false;
      this.displayedColumns = ['username', 'firstName', 'lastName', 'email'];
    }
  }

  @Output() onSelectUserForEdit = new EventEmitter<User>();
  @Output() onDeleteUser = new EventEmitter<User>();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }

  onSelectUser(user) {
    this.onSelectUserForEdit.emit(user);
    this.selectedRowIndex = user.id;
  }

  deleteUser(user) {
    this.onDeleteUser.emit(user);
  }
}
