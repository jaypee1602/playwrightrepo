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
  InformationUnit,
  JournalEntry,
  JournalEntryStatus,
  PaymentInstance,
  PaymentInstanceTypes,
} from '@app/core/models';
import { MatPaginator } from '@angular/material/paginator';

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

  @Input() public paymentInstances: PaymentInstance[];

  @Input() public informationUnits: InformationUnit[];

  @Input() public isFirstRun: boolean;

  @Input() public isManulaBooking: boolean;

  @Input() public filteredJournalEntries: JournalEntry[];

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public editBooking = new EventEmitter<any>();

  @Output() public updateEditBookingDialog = new EventEmitter<any>();

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<JournalEntry>;

  public selection: SelectionModel<JournalEntry>;

  public journalEntryStatus: typeof JournalEntryStatus;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public isReviewed: boolean;

  public JSON;

  @ViewChild(MatPaginator) public paginator: MatPaginator;

  public ngOnInit(): void {
    this.JSON = JSON;
    this.journalEntryStatus = JournalEntryStatus;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<JournalEntry>(true, []);
    this.dataSource = new MatTableDataSource<JournalEntry>(this.bookingReviewTableData?.journalEntries);
  }

  public ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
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
    this.isReviewed = this.isJournalEntriesReviwed();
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
    this.review.emit(journalEntries);
  }

  public onEditBooking(journalEntry: JournalEntry): void {
    const paymentInstances = this.paymentInstances.filter(
      ({ informationUnitId }) => informationUnitId === journalEntry?.informationUnitId,
    );
    this.editBooking.emit({ informationUnits: this.informationUnits, paymentInstances, journalEntry });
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

  private isJournalEntriesReviwed(): boolean {
    return this.selection.selected.some(
      (journalEntry) => journalEntry?.status === JournalEntryStatus.REVIEWED,
    );
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'status',
      'type',
      'totalAmount',
      'konto',
      'konto_name',
      'gegenKonto',
      'gegenKonto_name',
      'invoiceNumber',
      'created',
      'serviceDateStart',
      'costCenter',
    ];
  }
}
