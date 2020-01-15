import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatPaginator, MatTableDataSource, PageEvent} from '@angular/material';
import {SelectionModel} from '@angular/cdk/collections';
import {Paging} from '@app/core/models';

@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss']
})
export class TransactionsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['name', 'purpose', 'amount', 'assign'];
  selection = new SelectionModel<any>(true, []);
  _isSelection = false;

  pageEvent: PageEvent;
  length: number;
  pageSize: number;
  pageIndex: number;
  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  assignList = [
    {
      name: 'Geldtransfer',
      id: 1
    },
    {
      name: 'Kreditzahlung',
      id: 2
    },
    {
      name: 'Bankgebühren',
      id: 3
    },
    {
      name: 'Privat',
      id: 4
    },
    {
      name: 'Eigenbeleg buchen',
      id: 5
    }
  ];

  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;

  @Input() set transactions(transactions) {
    if (transactions && transactions.length) {
      this.initTable(transactions);
    }
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(1800, paging.currentPageNumber, paging.pageSize);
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

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns = ['select', 'name', 'purpose', 'amount', 'assign'];
    }
  }

  @Output() onPaginate = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.filterPredicate = (transaction, filter) => {
      return transaction.account.id && transaction.account.id === filter.paymentId ||
        transaction.account.refObjectId && transaction.account.refObjectId === filter.refObjectId;
    };
    this.dataSource.paginator = this.paginator;
  }

  setPagination(length, startIndex, pageSize) {
    this.length = length;
    this.pageIndex = startIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.onPaginate.emit({page: this.pageIndex, size: this.pageSize});
    return event;
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    if (!this.dataSource) {
      return;
    }
    let numSelected = this.selection.selected.filter(item => item.checked).length;
    const numRows = this.dataSource.data.length;
    if (numSelected > numRows) {
      numSelected = numRows;
    }
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (!this.dataSource) {
      return;
    }
    this.isAllSelected() ?
      this.uncheckRows() :
      this.dataSource.data.forEach(row => {
        this.selection.select(row);
        this.checkRows();
      });
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  uncheckRows() {
    this.selection.selected.forEach(item => item.checked = false);
  }

  checkRows() {
    this.selection.selected.forEach(item => item.checked = true);
  }

  hasValue() {
    return this.selection.selected.some(item => item.checked);
  }

  checked(row) {
    this.selection.select(row);
    const found = this.findById(row);
    if (found) {
      found.checked = true;
    }
  }

  unchecked(row) {
    const found = this.findById(row);
    if (found) {
      found.checked = false;
    }
    this.selection.deselect(found);
  }

  isChecked(row) {
    const found = this.findById(row);
    if (found) {
      return found.checked;
    }
  }

  findById(row) {
    return this.selection.selected.find(x => x.id === row.id);
  }

  toggle(row) {
    if (row.checked) {
      this.unchecked(row);
    } else {
      this.checked(row);
    }
  }
}
