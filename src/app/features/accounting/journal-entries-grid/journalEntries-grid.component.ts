import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Dictionary } from '@ngrx/entity';
import { take } from 'rxjs/operators';
import { MatTableDataSource } from '@angular/material/table';
import { UserService } from '@app/core/services/user.service';
import { DateTypes, JournalEntryStatus, JournalEntry, JournalEntrySourceType } from '@app/core/models';
import { FilterNames } from '@app/constants';

interface FilterValue {
  [FilterNames.statusId]: string;
  [FilterNames.fromDate]: string;
  [FilterNames.toDate]: string;
}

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

  filterValue: FilterValue;

  @Input() isLoading = false;

  @Input() hideControls = false;

  @Input() dateType = DateTypes.serviceDateEnd;

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    if (journalEntries) {
      const creatorIds = journalEntries.map((entry) => entry && entry.createdBy);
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
          this.setDataFilter(this.filterValue);
        });
    }
  }

  @Input() set filter(filterValue: FilterValue) {
    this.filterValue = { ...filterValue };
    this.setDataFilter(this.filterValue);
  }

  @Output() deleteJournalEntry = new EventEmitter<number>();

  @Output() editJournalEntry = new EventEmitter<any>();

  constructor(private readonly userService: UserService) {}

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      // if serviceDateEnd null use serviceDateStart
      const date =
        this.dateType === DateTypes.serviceDateEnd // eslint-disable-line no-nested-ternary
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

  setDataFilter(filterValue: FilterValue) {
    if (this.dataSource && filterValue) {
      this.dataSource.filter =
        filterValue &&
        (filterValue[FilterNames.fromDate] ||
          filterValue[FilterNames.toDate] ||
          filterValue[FilterNames.statusId])
          ? filterValue
          : '';
    }
  }

  deleteEntry(journalEntry) {
    this.deleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.editJournalEntry.emit(journalEntry);
  }
}
