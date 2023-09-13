import {
  AfterViewInit,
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
import { SelectionModel } from '@angular/cdk/collections';
import {
  DateTypes,
  InformationUnit,
  JournalEntry,
  JournalEntryStatus,
  Paging,
  PaymentInstance,
  PaymentInstanceTypes,
} from '@app/shared/models';
import { MatPaginator } from '@angular/material/paginator';
import { untilDestroyed } from '@ngneat/until-destroy';
import { tap } from 'rxjs/operators';

@Component({
  selector: 'do-booking-review-grid',
  templateUrl: './booking-review-grid.component.html',
  styleUrls: ['./booking-review-grid.component.scss'],
})
export class BookingReviewGridComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() public bookingReviewTableData: {
    date: string;
    journalEntries: JournalEntry[];
  };

  @Input() public pagination: Paging;

  @Input() public dateType: DateTypes;

  @Input() public paymentInstances: PaymentInstance[];

  @Input() public informationUnits: InformationUnit[];

  @Input() public isFirstRun: boolean;

  @Input() public isManulaBooking: boolean;

  @Input() public filteredJournalEntries: JournalEntry[];

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public editBooking = new EventEmitter<{
    informationUnits: InformationUnit[];
    paymentInstances: PaymentInstance[];
    journalEntry: JournalEntry;
    index: number;
  }>();

  @Output() public updateEditBookingDialog = new EventEmitter<{
    journalEntries: JournalEntry[];
    informationUnits: InformationUnit[];
    allPaymentInstances: PaymentInstance[];
  }>();

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
  }>();

  public isReviewed: boolean;

  public displayedColumns: string[];

  public selection: SelectionModel<JournalEntry>;

  public dataSource: MatTableDataSource<JournalEntry>;

  public journalEntryStatus: typeof JournalEntryStatus;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  @ViewChild(MatPaginator) public paginator: MatPaginator;

  public ngOnInit(): void {
    this.journalEntryStatus = JournalEntryStatus;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<JournalEntry>(true, []);
    this.dataSource = new MatTableDataSource<JournalEntry>(
      this.groupJournalEntries(this.bookingReviewTableData.journalEntries),
    );
  }

  public ngAfterViewInit() {
    this.paginator.page
      .pipe(
        untilDestroyed(this),
        tap(() => {
          this.paginate.emit({
            page: this.paginator.pageIndex,
            size: this.paginator.pageSize,
          });
        }),
      )
      .subscribe();
  }

  public ngOnChanges(changes: SimpleChanges): void {
    const { informationUnits, paymentInstances, filteredJournalEntries } = changes;
    if (filteredJournalEntries?.currentValue) {
      this.onUpdateEditBookingDialog(
        filteredJournalEntries?.currentValue?.reduce(
          (acc, paymentInstance) => [...acc, ...paymentInstance.journalEntries],
          [],
        ),
        informationUnits?.currentValue || this.informationUnits,
        paymentInstances?.currentValue || this.paymentInstances,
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
    const paymentInstances = this.paymentInstances.filter(
      ({ informationUnitId }) => informationUnitId === journalEntry?.informationUnitId,
    );
    this.editBooking.emit({ informationUnits: this.informationUnits, paymentInstances, journalEntry, index });
  }

  public onUpdateEditBookingDialog(
    journalEntries: JournalEntry[],
    informationUnits: InformationUnit[],
    allPaymentInstances: PaymentInstance[],
  ): void {
    if (journalEntries || informationUnits || allPaymentInstances) {
      this.updateEditBookingDialog.emit({
        journalEntries,
        informationUnits,
        allPaymentInstances,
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

  private groupJournalEntries(journalEntries: JournalEntry[]): JournalEntry[] {
    return journalEntries
      .reduce((acc, journalEntry) => {
        if (journalEntry.paymentInstanceId) {
          (acc[journalEntry?.paymentInstanceId] = acc[journalEntry?.paymentInstanceId] || []).push(
            journalEntry,
          );
          return [...acc];
        }
        return [journalEntry];
      }, [])
      .filter((paymentInstances) => paymentInstances);
  }
}
