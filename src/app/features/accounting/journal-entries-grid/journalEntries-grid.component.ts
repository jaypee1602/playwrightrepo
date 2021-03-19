import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dictionary } from '@ngrx/entity';
import { take } from 'rxjs/operators';
import { MatTableDataSource } from '@angular/material/table';
import { UserService } from '@app/core/services/user.service';
import {
  DateTypes,
  JournalEntryStatus,
  JournalEntry,
  JournalEntrySourceType,
} from '@app/core/models';

@Component({
  selector: 'do-journal-entries-grid',
  templateUrl: './journalEntries-grid.component.html',
  styleUrls: ['./journalEntries-grid.component.scss'],
})
export class JournalEntriesGridComponent {
  dataSource: any;

  displayedColumns: string[];

  journalEntryStatus = JournalEntryStatus;

  journalEntrySourceType = JournalEntrySourceType;

  creatorNames: Dictionary<string> = {};

  @Input() isLoading = false;

  @Input() hideControls = false;

  @Input() dateType = DateTypes.serviceDateEnd;

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    if (journalEntries) {
      const creatorIds = journalEntries.map(
        (entry) => entry && entry.createdBy,
      );
      this.userService
        .getUsersEmailsArrayAsObservable(creatorIds)
        .pipe(take(1))
        .subscribe((result) => {
          creatorIds.forEach((id, index) => {
            this.creatorNames[id] = result[index] ? result[index] : `${id}`;
          });
          this.displayedColumns = this.hideControls
            ? [
                'id',
                'debit',
                'credit',
                'bookingDate',
                'documentDate',
                'serviceDateStart',
                'serviceDateEnd',
                'preliminaryVatReturnDate',
                'creatorName',
                'status',
              ]
            : [
                'id',
                'debit',
                'credit',
                'bookingDate',
                'documentDate',
                'serviceDateStart',
                'serviceDateEnd',
                'preliminaryVatReturnDate',
                'creatorName',
                'status',
                'editColumn',
                'deleteColumn',
              ];
          this.initTable(journalEntries);
        });
    }
  }

  @Input() set filter(filterValue) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue &&
      (filterValue.fromDate || filterValue.toDate || filterValue.statusId)
        ? filterValue
        : '';
  }

  @Output() onDeleteJournalEntry = new EventEmitter<number>();

  @Output() onEditJournalEntry = new EventEmitter<any>();

  constructor(private readonly userService: UserService) {}

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      // if serviceDateEnd null use serviceDateStart
      const date =
        this.dateType === DateTypes.serviceDateEnd
          ? journalEntry[DateTypes.serviceDateEnd]
            ? new Date(journalEntry[DateTypes.serviceDateEnd])
            : new Date(journalEntry.serviceDateStart)
          : new Date(journalEntry[this.dateType]);

      return (
        (!filter.statusId || journalEntry.status === filter.statusId) &&
        (!filter.fromDate || date >= filter.fromDate) &&
        (!filter.toDate || date <= filter.toDate)
      );
    };
  }

  deleteEntry(journalEntry) {
    this.onDeleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.onEditJournalEntry.emit(journalEntry);
  }
}
