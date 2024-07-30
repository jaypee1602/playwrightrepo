import { SelectionModel } from '@angular/cdk/collections';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { GraphqlPaginatorComponent } from '@app/shared/components/graphql-paginator/graphql-paginator.component';
import { PageChangeEmit, PageInfo } from '@app/shared/grapql/graphql-types';
import {
  DateTypes,
  JournalEntry,
  JournalEntrySourceType,
  JournalEntryStatus,
  PaymentInstanceTypes,
} from '@app/shared/models';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-booking-review-grid',
  templateUrl: './booking-review-grid.component.html',
  styleUrls: ['./booking-review-grid.component.scss'],
})
export class BookingReviewGridComponent implements OnInit, OnChanges {
  @Input() public bookingReviewTableData: {
    date: string;
    journalEntries: JournalEntry[];
    pageInfo: PageInfo;
  };

  @Input() public dateType: DateTypes;

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  @Input() public isFirstRun: boolean;

  @Input() public filteredJournalEntries: JournalEntry[];

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public editBooking = new EventEmitter<{
    journalEntry: JournalEntry;
    index: number;
    paginator: GraphqlPaginatorComponent;
  }>();

  @Output() public updateEditBookingDialog = new EventEmitter<{
    journalEntries: JournalEntry[];
  }>();

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
  }>();

  @ViewChild('paginator') paginator: GraphqlPaginatorComponent;

  public isReviewed: boolean;

  public displayedColumns: string[];

  public selection: SelectionModel<JournalEntry>;

  public dataSource: MatTableDataSource<JournalEntry>;

  public journalEntryStatus: typeof JournalEntryStatus;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public ngOnInit(): void {
    this.journalEntryStatus = JournalEntryStatus;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<JournalEntry>(true, []);
    this.dataSource = new MatTableDataSource<JournalEntry>(this.bookingReviewTableData.journalEntries);
  }

  public ngOnChanges(changes: SimpleChanges): void {
    const { filteredJournalEntries } = changes;
    if (filteredJournalEntries?.currentValue) {
      this.onUpdateEditBookingDialog(
        filteredJournalEntries?.currentValue?.reduce(
          (acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries],
          [],
        ),
      );
    }
  }

  public toggle(row: JournalEntry): void {
    this.selection.toggle(row);
    this.isReviewed = this.isJournalEntriesReviewed();
  }

  public isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  public masterToggle(): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource.data.forEach((row) => this.selection.select(row));
  }

  public onReview(journalEntries: JournalEntry[]): void {
    const reviewJournalEntries = journalEntries.reduce(
      (acc, journalEntry) =>
        Array.isArray(journalEntry) ? [...acc, ...journalEntry] : [...acc, journalEntry],
      [],
    );
    this.review.emit(reviewJournalEntries);
  }

  public onEditBooking(row: JournalEntry | JournalEntry[], index: number): void {
    const journalEntry = Array.isArray(row) ? row[0] : row;
    this.editBooking.emit({ journalEntry, index, paginator: this.paginator });
  }

  public onUpdateEditBookingDialog(journalEntries: JournalEntry[]): void {
    if (journalEntries) {
      this.updateEditBookingDialog.emit({
        journalEntries,
      });
    }
  }

  private isJournalEntriesReviewed(): boolean {
    return this.selection.selected
      .reduce((acc: JournalEntry[], val: JournalEntry) => acc.concat(val), [])
      .some((journalEntry) => journalEntry?.status === JournalEntryStatus.REVIEWED);
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'status',
      'type',
      'totalAmount',
      'ust',
      'konto',
      'konto_name',
      'gegenKonto',
      'gegenKonto_name',
      'invoiceNumber',
      'created',
      'serviceDateStart',
      'preliminaryVatReturnDate',
      'costCenter',
    ];
  }

  isPrevSame(i, journalEntry) {
    if (
      i === 0 ||
      journalEntry?.sourceType === JournalEntrySourceType.MANUAL_BOOKING ||
      journalEntry?.sourceType === JournalEntrySourceType.TX_ASSIGN
    ) {
      return false;
    }

    return (
      this.bookingReviewTableData.journalEntries[i - 1].paymentInstanceId === journalEntry.paymentInstanceId
    );
  }
}
