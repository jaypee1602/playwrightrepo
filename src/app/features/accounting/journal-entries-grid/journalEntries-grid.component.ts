import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { Dictionary } from '@ngrx/entity';
import { MatTableDataSource } from '@angular/material/table';
import {
  DateTypes,
  JournalEntryStatus,
  JournalEntry,
  JournalEntrySourceType,
  Paging,
} from '@app/shared/models';
import { FilterNames } from '@app/shared/constants';
import { MatSort } from '@angular/material/sort';

interface FilterValue {
  [FilterNames.statusId]: string;
  [FilterNames.fromDate]: Date | string;
  [FilterNames.toDate]: Date | string;
}

@Component({
  selector: 'do-journal-entries-grid',
  templateUrl: './journalEntries-grid.component.html',
  styleUrls: ['./journalEntries-grid.component.scss'],
})
export class JournalEntriesGridComponent {
  dataSource;

  displayedColumns: string[];

  journalEntryStatus = JournalEntryStatus;

  journalEntrySourceType = JournalEntrySourceType;

  creatorNames: Dictionary<string> = {};

  filterValue: FilterValue;

  length: number;

  pageIndex: number;

  pageSize: number;

  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  @Input() isLoading = false;

  @Input() hideControls = false;

  @Input() dateType = DateTypes.serviceDateStart;

  @Input() refObjectId: number;

  @Input() set journalEntries(journalEntries: JournalEntry[]) {
    if (journalEntries) {
      this.displayedColumns = this.hideControls
        ? [
            'id',
            'debit',
            'credit',
            'taxQuota',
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
            'taxQuota',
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
    }
  }

  @Input() set filter(filterValue: FilterValue) {
    this.filterValue = { ...filterValue };
    this.setDataFilter(this.filterValue);
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(paging.totalElements, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Output() deleteJournalEntry = new EventEmitter<number>();

  @Output() editJournalEntry = new EventEmitter<JournalEntry>();

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
  }>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: JournalEntry[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.sort = this.sort;
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      // if serviceDateStart null use serviceDateStart
      let date;

      if (this.dateType === DateTypes.serviceDateStart) {
        date = journalEntry[DateTypes.serviceDateStart]
          ? new Date(journalEntry[DateTypes.serviceDateStart])
          : new Date(journalEntry.serviceDateStart);
      } else {
        date = new Date(journalEntry[this.dateType]);
      }

      return (
        (!filter.statusId || journalEntry.status === filter.statusId) &&
        (!filter.fromDate || date >= filter.fromDate) &&
        (!filter.toDate || date <= filter.toDate)
      );
    };
  }

  setDataFilter(filterValue: FilterValue): void {
    if (this.dataSource && filterValue) {
      this.dataSource.filter =
        filterValue[FilterNames.fromDate] ||
        filterValue[FilterNames.toDate] ||
        filterValue[FilterNames.statusId]
          ? filterValue
          : '';
    }
  }

  deleteEntry(journalEntry: JournalEntry): void {
    this.deleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry: JournalEntry): void {
    this.editJournalEntry.emit(journalEntry);
  }

  setPagination(length: number, pageIndex: number, pageSize: number): void {
    console.warn(length, pageIndex, pageSize);
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  changePage(event): void {
    this.paginate.emit({
      page: event.pageIndex,
      size: event.pageSize,
    });
  }
}
