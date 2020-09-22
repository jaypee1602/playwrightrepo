import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {Account, DateTypes, JournalEntryStatus} from '@app/core/models';

@Component({
  selector: 'do-journal-entries-grid',
  templateUrl: './journalEntries-grid.component.html',
  styleUrls: ['./journalEntries-grid.component.scss']
})
export class JournalEntriesGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  journalEntryStatus = JournalEntryStatus;

  @Input() isLoading = false;
  @Input() dateType = DateTypes.serviceDateEnd;

  @Input() set journalEntries(journalEntries) {
    if (journalEntries) {
      this.displayedColumns = ['id', 'debit', 'credit', 'bookingDate', 'documentDate', 'serviceDateStart', 'serviceDateEnd', 'preliminaryVatReturnDate', 'status', 'editColumn', 'deleteColumn'];
      this.initTable(journalEntries);
    }
  }

  @Input() set filter(filterValue) {
    if (filterValue && (filterValue.fromDate || filterValue.toDate || filterValue.statusId)) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Input() accountsList: Account[];

  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onEditJournalEntry = new EventEmitter<any>();

  constructor() { }

  ngOnInit() { }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {

      // if serviceDateEnd null use serviceDateStart
      const date = this.dateType === DateTypes.serviceDateEnd ? (journalEntry[DateTypes.serviceDateEnd] ?
        new Date(journalEntry[DateTypes.serviceDateEnd]) : new Date(journalEntry.serviceDateStart)) : new Date(journalEntry[this.dateType]);

      return (!filter.statusId || journalEntry.status === filter.statusId)
        && (!filter.fromDate || (date >= filter.fromDate))
        && (!filter.toDate || (date <= filter.toDate));
    };
  }

  deleteEntry(journalEntry) {
    this.onDeleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.onEditJournalEntry.emit(journalEntry);
  }
}
