import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {Partner} from '@app/core/models';
import {MatSort, MatTableDataSource} from '@angular/material';

@Component({
  selector: 'do-users-grid',
  templateUrl: './users-grid.component.html'
})
export class UsersGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;

  @Input() set users(users) {
    if (users) {
      this.displayedColumns = ['username', 'email', 'editColumn', 'deleteColumn'];
      this.initTable(users);
    }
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

  @Output() onSelectUserForEdit = new EventEmitter<Partner>();
  @Output() onDeleteUser = new EventEmitter<Partner>();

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
    this.onDeleteUser.emit(user.id);
  }
}
