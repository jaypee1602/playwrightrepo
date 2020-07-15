import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {JournalEntry, JournalEntryStatus, RefObject} from '@app/core/models';
import {UtilsService} from '@app/core/services';
import {Subscription} from 'rxjs';
import {getBookingAccounts} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';

@Component({
  selector: 'do-booking-review-grid',
  templateUrl: './booking-review-grid.component.html',
  styleUrls: ['./booking-review-grid.component.scss']
})
export class BookingReviewGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['id', 'previewColumn', 'debit', 'credit', 'serviceDateStart', 'serviceDateEnd', 'preliminaryVatReturnDate', 'refObjectId', 'status'];
  journalEntryStatus = JournalEntryStatus;
  _journalEntries: JournalEntry[] = [];
  date: string = '';

  private subscription: Subscription = new Subscription();

  @Input() refObjects: RefObject[];

  @Input() set journalEntries(group: {date: string, journalEntries: JournalEntry[]}) {
    this._journalEntries = group && group.journalEntries;
    if (this._journalEntries) {
      this.date = group.date;
      this.initTable(this._journalEntries);
    }
    // console.log('dsv', this.dataSource.filteredData);
  }

  @Input() set filter(filterValue) {
    if (filterValue && (filterValue.fromDate || filterValue.toDate || filterValue.refObjectId)) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Output() onSelectForPreview = new EventEmitter<JournalEntry>();
  @Output() onSelectForUpdate = new EventEmitter<JournalEntry>();
  @Output() onReview = new EventEmitter<JournalEntry[]>();
  @Output() onExport = new EventEmitter<JournalEntry[]>();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private utilsService: UtilsService,
    private store: Store<State>,
  ) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      return (!filter.refObjectId || journalEntry.refObjectId === filter.refObjectId)
        && (!filter.fromDate || (new Date(journalEntry.serviceDateStart) >= filter.fromDate))
        && (!filter.toDate || (new Date(journalEntry.serviceDateStart) <= filter.toDate));
    };

    this.dataSource.sort = this.sort;
  }

  preview(journalEntry: JournalEntry) {
    this.onSelectForPreview.emit(journalEntry);
  }

  stringToDateFormatter(date: string): string {
    return this.utilsService.stringToDateFormatter(date);
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  update(journalEntry: JournalEntry) {
    this.onSelectForUpdate.emit(journalEntry);
  }

  getAccount(id) {
    return this.store.select(getBookingAccounts, {id});
  }

  review() {
    this.onReview.emit(this.dataSource.filteredData);
  }

  export() {
    this.onExport.emit(this.dataSource.filteredData);
  }

  checkReviewed() {
    return this.dataSource.filteredData.some(item => item.status === JournalEntryStatus.CREATED);
  }

  checkExported() {
    return this.dataSource.filteredData.some(item => item.status !== JournalEntryStatus.EXPORTED);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
