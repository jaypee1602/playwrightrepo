import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {getBookingAccounts, getInfoUnitById} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Dictionary} from '@ngrx/entity';
import {take} from 'rxjs/operators';
import {UtilsService, UserService} from '@app/core/services';
import {JournalEntry, JournalEntryStatus, DateTypes} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

interface GroupBy {
  informationUnitId: string;
  isGroupBy: boolean;
  ids: number[];
}

@UntilDestroy()
@Component({
  selector: 'do-booking-review-grid',
  templateUrl: './booking-review-grid.component.html',
  styleUrls: ['./booking-review-grid.component.scss']
})
export class BookingReviewGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['id', 'previewColumn', 'debit', 'credit', 'bookingDate', 'documentDate', 'serviceDateStart', 'serviceDateEnd', 'preliminaryVatReturnDate', 'refObjectId', 'creatorName', 'status', 'editColumn', 'deleteColumn'];
  journalEntryStatus = JournalEntryStatus;
  _journalEntries: (JournalEntry | GroupBy)[] = [];
  headingDate = '';
  dateType: string;
  creatorNames: Dictionary<string> = {};


  @Input() set journalEntries(group: {date: string, journalEntries: JournalEntry[], type: DateTypes}) {
    this._journalEntries = group && group.journalEntries;
    this.dateType = group && group.type;
    if (this._journalEntries && this._journalEntries.length) {
      const creatorIds = group.journalEntries.map(entry => entry.createdBy);
      this.userService.getUsersEmailsArrayAsObservable(creatorIds)
        .pipe(untilDestroyed(this))
        .pipe(take(1))
        .subscribe(
          result => {
            creatorIds.forEach((id, index) => {
              this.creatorNames[id] = result[index] ? result[index] : id + '';
            });
          }
        );
      this.headingDate = group.date;
      const journalEntries = this.groupByInfoUnitId(this._journalEntries);
      this.initTable(this.detectEntriesIsEditable(journalEntries));
    }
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
  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onEditJournalEntry = new EventEmitter<any>();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    private readonly utilsService: UtilsService,
    private readonly store: Store<State>,
    private readonly userService: UserService
  ) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<(JournalEntry | GroupBy)[]>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {

      // if serviceDateEnd null use serviceDateStart
      const date = this.dateType === DateTypes.serviceDateEnd ? (journalEntry[DateTypes.serviceDateEnd] ?
        new Date(journalEntry[DateTypes.serviceDateEnd]) : new Date(journalEntry.serviceDateStart)) : new Date(journalEntry[this.dateType]);

      // here we not filter row<GroupBy> (this row hide or show by 'isGroup' function)
      return (!filter.refObjectId || journalEntry.refObjectId === filter.refObjectId)
        && (!filter.fromDate || (date >= filter.fromDate))
        && (!filter.toDate || (date <= filter.toDate)) || journalEntry.isGroupBy;
    };
    this.dataSource.sort = this.sort;
  }

  checkFilteredTable() {
    // check length without including row<GroupBy>
    return this.dataSource && this.dataSource.filteredData.filter(item => !item.isGroupBy).length;
  }

  preview(journalEntry: JournalEntry) {
    this.onSelectForPreview.emit(journalEntry);
  }

  update(journalEntry: JournalEntry) {
    this.onSelectForUpdate.emit(journalEntry);
  }

  getAccount(id) {
    return this.store.select(getBookingAccounts, {id});
  }

  getInfoUnit(id) {
    return this.store.select(getInfoUnitById, id);
  }

  isGroup(item) {
    return item.isGroupBy && this.checkGroupRow(item);
  }

  checkGroupRow(groupRow) {
    const filteredDataIds = this.dataSource && this.dataSource.filteredData && this.dataSource.filteredData
      .filter(item => item.id).map(item => item.id);
    return groupRow && groupRow.ids && groupRow.ids.some(item => filteredDataIds.includes(item));
  }

  groupByInfoUnitId(journalEntries) {
    const newJournalEntries = [...journalEntries];
    newJournalEntries.sort((a: any, b: any) => b.informationUnitId - a.informationUnitId);

    // find unique informationUnitId's
    const uniqueIds = newJournalEntries.map(item => item.informationUnitId)
      .filter((value, index, arr) => arr.indexOf(value) === index);

    // added object<GroupBy> before sorted and grouped by informationUnitId journal entries
    for (let i = 0; i < uniqueIds.length; i++) {
      const index = newJournalEntries.findIndex(item => item.informationUnitId === uniqueIds[i]);
      newJournalEntries.splice(index, 0, {informationUnitId: uniqueIds[i], isGroupBy: true} as GroupBy);
    }
    for (let i = 0; i < uniqueIds.length; i++) {
      const allJournalEntriesForIU = newJournalEntries.filter(item => item.informationUnitId === uniqueIds[i]);
      const ids = allJournalEntriesForIU.map(item => item.id);
      const groupByObj = {
        informationUnitId: uniqueIds[i],
        ids,
        isGroupBy: true
      };
      const index = newJournalEntries.findIndex(item => item.informationUnitId === uniqueIds[i]);
      newJournalEntries.splice(index, 0, groupByObj);
    }
    return newJournalEntries;
  }

  review() {
    this.onReview.emit(this.dataSource.filteredData);
  }

  export() {
    this.onExport.emit(this.dataSource.filteredData);
  }

  checkReviewed() {
    // filtered by id because we have objects for grouping (GroupBy interface)
    return this.dataSource.filteredData.filter(item => item.id).some(item => item.status === JournalEntryStatus.CREATED);
  }

  checkExported() {
    // filtered by id because we have objects for grouping (GroupBy interface)
    return this.dataSource.filteredData.filter(item => item.id).some(item => item.status !== JournalEntryStatus.EXPORTED);
  }

  deleteEntry(journalEntry) {
    this.onDeleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.onEditJournalEntry.emit(journalEntry);
  }

  private detectEntriesIsEditable(entries: JournalEntry[]) {
    return entries.map(entry => {
      let $isEditable = false;
      switch (entry.sourceType) {
        case 'MANUAL_BOOKING': {
          $isEditable = true;
          break;
        }
        case 'MATCHING': {
          $isEditable = true;
          break;
        }
        case 'UPV' : {
          if (entry.status === this.journalEntryStatus.EXPORTED || entry.status === this.journalEntryStatus.PAID) {
            break;
          }
          $isEditable = true;
          break;
        }
        case 'UPV_SCHEDULED_PAYMENTS' : {
          if (entry.status === this.journalEntryStatus.EXPORTED || entry.status === this.journalEntryStatus.PAID) {
            break;
          }
          $isEditable = true;
          break;
        }
      }
      return { ...entry, $isEditable };
    })
  }

}
