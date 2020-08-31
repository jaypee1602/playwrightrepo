import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {Account} from '@app/core/models';

@Component({
  selector: 'do-journal-entries-grid',
  templateUrl: './journalEntries-grid.component.html',
  styleUrls: ['./journalEntries-grid.component.scss']
})
export class JournalEntriesGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];

  @Input() isLoading = false;

  @Input() set journalEntries(journalEntries) {
    if (journalEntries) {
      this.displayedColumns = ['id', 'debit', 'credit', 'serviceDateStart', 'serviceDateEnd', 'preliminaryVatReturnDate', 'editColumn', 'deleteColumn'];
      this.initTable(journalEntries);
    }
  }

  @Input() accountsList: Account[];

  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onEditJournalEntry = new EventEmitter<any>();

  constructor() { }

  ngOnInit() { }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  deleteEntry(journalEntry) {
    this.onDeleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.onEditJournalEntry.emit(journalEntry);
  }
}
