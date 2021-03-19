import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Dictionary } from '@ngrx/entity';
import { take } from 'rxjs/operators';
import { UtilsService, UserService, AccountService } from '@app/core/services';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
} from '@app/core/models';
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
  styleUrls: ['./booking-review-grid.component.scss'],
})
export class BookingReviewGridComponent {
  dataSource: any;

  displayedColumns = [
    'id',
    'previewColumn',
    'debit',
    'credit',
    'bookingDate',
    'documentDate',
    'serviceDateStart',
    'serviceDateEnd',
    'preliminaryVatReturnDate',
    'refObjectId',
    'creatorName',
    'status',
    'editColumn',
    'deleteColumn',
  ];

  journalEntryStatus = JournalEntryStatus;

  journalEntrySourceType = JournalEntrySourceType;

  _journalEntries: (JournalEntry | GroupBy)[] = [];

  headingDate = '';

  dateType: string;

  creatorNames: Dictionary<string> = {};

  @Input() infoUnits: InformationUnit[] = [];

  @Input() set journalEntries(group: {
    date: string;
    journalEntries: JournalEntry[];
    type: DateTypes;
  }) {
    this._journalEntries = group && group.journalEntries;
    this.dateType = group && group.type;
    if (this._journalEntries && this._journalEntries.length) {
      const creatorIds = group.journalEntries.map((entry) => entry.createdBy);
      this.userService
        .getUsersEmailsArrayAsObservable(creatorIds)
        .pipe(untilDestroyed(this))
        .pipe(take(1))
        .subscribe((result) => {
          creatorIds.forEach((id, index) => {
            this.creatorNames[id] = result[index] ? result[index] : `${id}`;
          });
        });
      this.headingDate = group.date;
      const journalEntries = this.groupByInfoUnitId(this._journalEntries);
      this.initTable(this.detectEntriesIsEditable(journalEntries));
    }
  }

  @Input() set filter(filterValue) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue &&
      (filterValue.fromDate || filterValue.toDate || filterValue.refObjectId)
        ? filterValue
        : '';
  }

  @Output() onSelectForPreview = new EventEmitter<JournalEntry>();

  @Output() onSelectForUpdate = new EventEmitter<JournalEntry>();

  @Output() onReview = new EventEmitter<JournalEntry[]>();

  @Output() onDeleteJournalEntry = new EventEmitter<number>();

  @Output() onEditJournalEntry = new EventEmitter<any>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private readonly utilsService: UtilsService,
    private readonly userService: UserService,
    public accountService: AccountService,
  ) {}

  initTable(data) {
    this.dataSource = new MatTableDataSource<(JournalEntry | GroupBy)[]>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      // if serviceDateEnd null use serviceDateStart
      const date =
        this.dateType === DateTypes.serviceDateEnd
          ? journalEntry[DateTypes.serviceDateEnd]
            ? new Date(journalEntry[DateTypes.serviceDateEnd])
            : new Date(journalEntry.serviceDateStart)
          : new Date(journalEntry[this.dateType]);

      // here we not filter row<GroupBy> (this row hide or show by 'isGroup' function)
      return (
        ((!filter.refObjectId ||
          journalEntry.refObjectId === filter.refObjectId) &&
          (!filter.fromDate || date >= filter.fromDate) &&
          (!filter.toDate || date <= filter.toDate)) ||
        journalEntry.isGroupBy
      );
    };
    this.dataSource.sort = this.sort;
  }

  checkFilteredTable() {
    // check length without including row<GroupBy>
    return (
      this.dataSource &&
      this.dataSource.filteredData.filter((item) => !item.isGroupBy).length
    );
  }

  preview(journalEntry: JournalEntry) {
    this.onSelectForPreview.emit(journalEntry);
  }

  update(journalEntry: JournalEntry) {
    this.onSelectForUpdate.emit(journalEntry);
  }

  isGroup(item) {
    return item.isGroupBy && this.checkGroupRow(item);
  }

  checkGroupRow(groupRow) {
    const filteredDataIds =
      this.dataSource &&
      this.dataSource.filteredData &&
      this.dataSource.filteredData
        .filter((item) => item.id)
        .map((item) => item.id);
    return (
      groupRow &&
      groupRow.ids &&
      groupRow.ids.some((item) => filteredDataIds.includes(item))
    );
  }

  groupByInfoUnitId(journalEntries) {
    const newJournalEntries = [...journalEntries];
    newJournalEntries.sort(
      (a: any, b: any) => b.informationUnitId - a.informationUnitId,
    );

    // find unique informationUnitId's
    const uniqueIds = newJournalEntries
      .map((item) => item.informationUnitId)
      .filter((value, index, arr) => arr.indexOf(value) === index);

    for (let i = 0; i < uniqueIds.length; i += 1) {
      const allJournalEntriesForIU = newJournalEntries.filter(
        (item) => item.informationUnitId === uniqueIds[i],
      );
      const ids = allJournalEntriesForIU.map((item) => item.id);
      const groupByObj = {
        infoUnit: this.infoUnits.find((item) => item.id === uniqueIds[i]),
        ids,
        isGroupBy: true,
      };
      const index = newJournalEntries.findIndex(
        (item) => item.informationUnitId === uniqueIds[i],
      );
      newJournalEntries.splice(index, 0, groupByObj);
    }
    return newJournalEntries;
  }

  review() {
    this.onReview.emit(this.dataSource.filteredData);
  }

  checkReviewed() {
    // filtered by id because we have objects for grouping (GroupBy interface)
    return this.dataSource.filteredData
      .filter((item) => item.id)
      .some((item) => item.status === JournalEntryStatus.CREATED);
  }

  deleteEntry(journalEntry) {
    this.onDeleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.onEditJournalEntry.emit(journalEntry);
  }

  private detectEntriesIsEditable(entries: JournalEntry[]) {
    return entries.map((entry) => {
      let $isEditable = false;
      switch (entry.sourceType) {
        case JournalEntrySourceType.MANUAL_BOOKING:
        case JournalEntrySourceType.MATCHING:
          $isEditable = true;
          break;
        case JournalEntrySourceType.UPV:
        case JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS:
          if (
            entry.status === JournalEntryStatus.EXPORTED ||
            entry.status === JournalEntryStatus.PAID
          ) {
            break;
          }
          $isEditable = true;
          break;
      }
      return { ...entry, $isEditable };
    });
  }
}
