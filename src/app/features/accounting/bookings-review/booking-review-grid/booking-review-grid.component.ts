import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Dictionary } from '@ngrx/entity';
import { take } from 'rxjs/operators';
import { UserService, AccountService } from '@app/core/services';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FilterNames, JOURNAL_ENTRY_CLASS, JOURNAL_ENTRY_I18N_TAG, JournalEntryTag } from '@app/constants';

interface GroupBy {
  informationUnitId: string;
  isGroupBy: boolean;
  ids: number[];
}
interface FilterValue {
  [FilterNames.refObjectId]: string;
  [FilterNames.fromDate]: Date | string;
  [FilterNames.toDate]: Date | string;
}

@UntilDestroy()
@Component({
  selector: 'do-booking-review-grid',
  templateUrl: './booking-review-grid.component.html',
  styleUrls: ['./booking-review-grid.component.scss'],
})
export class BookingReviewGridComponent {
  dataSource;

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
    'reviewColumn',
    'editColumn',
    'deleteColumn',
  ];

  journalEntryStatus = JournalEntryStatus;

  journalEntrySourceType = JournalEntrySourceType;

  journalEntryI18NTag = JOURNAL_ENTRY_I18N_TAG;

  journalEntryTag = JournalEntryTag;

  journalEntryClass = JOURNAL_ENTRY_CLASS;

  _journalEntries: (JournalEntry | GroupBy)[] = [];

  headingDate = '';

  dateType: string;

  creatorNames: Dictionary<string> = {};

  filterValue: FilterValue;

  @Input() infoUnits: InformationUnit[] = [];

  @Input() set groupData(group: { date: string; journalEntries: JournalEntry[]; type: DateTypes }) {
    this._journalEntries = group?.journalEntries;
    this.dateType = group?.type;
    if (this._journalEntries?.length) {
      const creatorIds = [
        ...new Set(group.journalEntries.map((entry) => entry.createdBy).filter((item) => !!item)),
      ];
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
      this.setDataFilter(this.filterValue);
    }
  }

  @Input() set filter(filterValue: FilterValue) {
    this.filterValue = { ...filterValue };
    this.setDataFilter(this.filterValue);
  }

  @Output() selectForPreview = new EventEmitter<JournalEntry>();

  @Output() selectForUpdate = new EventEmitter<JournalEntry>();

  @Output() review = new EventEmitter<JournalEntry[]>();

  @Output() deleteJournalEntry = new EventEmitter<number>();

  @Output() editJournalEntry = new EventEmitter<JournalEntry>();

  constructor(private readonly userService: UserService, public accountService: AccountService) {}

  initTable(data) {
    this.dataSource = new MatTableDataSource<(JournalEntry | GroupBy)[]>(data);
    this.dataSource.filterPredicate = (journalEntry, filter) => {
      // if serviceDateEnd null use serviceDateStart
      const date =
        // eslint-disable-next-line
        this.dateType === DateTypes.serviceDateEnd
          ? journalEntry[DateTypes.serviceDateEnd]
            ? new Date(journalEntry[DateTypes.serviceDateEnd])
            : new Date(journalEntry.serviceDateStart)
          : new Date(journalEntry[this.dateType]);

      // here we not filter row<GroupBy> (this row hide or show by 'isGroup' function)
      return (
        ((!filter.refObjectId || journalEntry.refObjectId === filter.refObjectId) &&
          (!filter.fromDate || date >= filter.fromDate) &&
          (!filter.toDate || date <= filter.toDate)) ||
        journalEntry.isGroupBy
      );
    };
  }

  setDataFilter(filterValue: FilterValue) {
    if (this.dataSource && filterValue) {
      this.dataSource.filter =
        filterValue[FilterNames.fromDate] ||
        filterValue[FilterNames.toDate] ||
        filterValue[FilterNames.refObjectId]
          ? filterValue
          : '';
    }
  }

  checkFilteredTable() {
    // check length without including row<GroupBy>
    return this.dataSource && this.dataSource.filteredData.filter((item) => !item.isGroupBy).length;
  }

  preview(journalEntry: JournalEntry) {
    this.selectForPreview.emit(journalEntry);
  }

  update(journalEntry: JournalEntry) {
    this.selectForUpdate.emit(journalEntry);
  }

  isGroup(item) {
    return item.isGroupBy && this.checkGroupRow(item);
  }

  checkGroupRow(groupRow) {
    const filteredDataIds =
      this.dataSource &&
      this.dataSource.filteredData &&
      this.dataSource.filteredData.filter((item) => item.id).map((item) => item.id);
    return groupRow && groupRow.ids && groupRow.ids.some((item) => filteredDataIds.includes(item));
  }

  groupByInfoUnitId(journalEntries) {
    const newJournalEntries = [...journalEntries];
    newJournalEntries.sort((a: JournalEntry, b: JournalEntry) => b.informationUnitId - a.informationUnitId);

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
      const index = newJournalEntries.findIndex((item) => item.informationUnitId === uniqueIds[i]);
      newJournalEntries.splice(index, 0, groupByObj);
    }
    return newJournalEntries;
  }

  onReview() {
    this.review.emit(this.dataSource.filteredData);
  }

  checkReviewed() {
    // filtered by id because we have objects for grouping (GroupBy interface)
    return (
      this.dataSource &&
      this.dataSource.filteredData
        .filter((item) => item.id)
        .some(
          (item) =>
            item.status === JournalEntryStatus.CREATED && item.sourceType !== JournalEntrySourceType.IMPORT,
        )
    );
  }

  deleteEntry(journalEntry) {
    this.deleteJournalEntry.emit(journalEntry.id);
  }

  editEntry(journalEntry) {
    this.editJournalEntry.emit(journalEntry);
  }

  private detectEntriesIsEditable(entries: JournalEntry[]) {
    return entries.map((entry) => {
      let $isEditable = false;

      if (
        entry.sourceType === JournalEntrySourceType.MATCHING ||
        entry.sourceType === JournalEntrySourceType.MANUAL_BOOKING ||
        ((entry.sourceType === JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS ||
          entry.sourceType === JournalEntrySourceType.UPV) &&
          !(entry.status === JournalEntryStatus.EXPORTED || entry.status === JournalEntryStatus.PAID))
      ) {
        $isEditable = true;
      }

      return { ...entry, $isEditable };
    });
  }
}
