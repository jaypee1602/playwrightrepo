import {Component, Input, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import {SelectionModel} from '@angular/cdk/collections';

@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss']
})
export class TransactionsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['name', 'amount', 'purpose', 'bookingDate', 'assign'];
  selection = new SelectionModel<any>(true, []);
  _isSelection = false;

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

  @Input() set transactions(transactions) {
    if (transactions) {
      this.initTable(transactions);
    }
  }

  @Input() set filter(filterValue) {
    if (filterValue) {
      this.dataSource.filter = filterValue;
    } else {
      this.dataSource.filter = '';
    }
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns = ['select', 'name', 'amount', 'purpose', 'bookingDate', 'assign'];
    }
  }


  constructor(private utilsService: UtilsService) {
  }

  ngOnInit() {
  }

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.filterPredicate = (transaction, filter) => transaction.paymentId === filter;
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    if (!this.dataSource) {
      return;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (!this.dataSource) {
      return;
    }
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

}
