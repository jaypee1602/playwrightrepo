import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {RefObject} from '@app/core/models';
import {UtilsService} from '@app/core/services';

@Component({
  selector: 'do-cash-books-grid',
  templateUrl: './cash-books-grid.component.html',
  styleUrls: ['./cash-books-grid.component.scss']
})
export class CashBooksGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;

  @Input() set cashBooks(cashBooks) {
    if (cashBooks) {
      this.displayedColumns = ['name', 'currency', 'refObjectId', 'viewColumn', 'editColumn'];
      this.initTable(cashBooks);
    }
  }

  @Input() refObjects: RefObject[];

  @Input() set filter(filterValue) {
    if (filterValue && (filterValue.search || filterValue.refObjectId)) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Output() onSelectCashBookForEdit = new EventEmitter<any>();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(private utilsService: UtilsService) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (cashBooks, filter) => {
      return (!filter.refObjectId || cashBooks.refObjectId === filter.refObjectId)
        && (!filter.search || cashBooks.name.indexOf(filter.search) > -1);
    };
    this.dataSource.sort = this.sort;
  }

  onSelectCashBook(cashBook) {
    this.onSelectCashBookForEdit.emit(cashBook);
    this.selectedRowIndex = cashBook.id;
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }
}
