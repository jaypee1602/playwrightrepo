import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';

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
      this.displayedColumns = ['currency', 'debit', 'credit', 'deleteColumn'];
      this.initTable(journalEntries);
    }
  }

  @Output() entryDeleted = new EventEmitter<any>();

  constructor() { }
  ngOnInit() { }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    console.log(this.dataSource);

  }

  deleteEntry(journalEntrie) {
    this.entryDeleted.emit(journalEntrie.id);
  }
}
