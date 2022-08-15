import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import {
  InformationUnit,
  JournalEntry,
  JournalEntryStatus,
  PaymentInstance,
  PaymentInstanceTypes,
} from '@app/core/models';

@Component({
  selector: 'do-booking-review-grid-test',
  templateUrl: './booking-review-grid-test.component.html',
  styleUrls: ['./booking-review-grid-test.component.scss'],
})
export class BookingReviewGridTestComponent implements OnInit {
  @Input() public bookingReviewTableData: {
    date: string;
    journalEntries: JournalEntry[];
  };

  @Input() public paymentInstances: PaymentInstance[];

  @Output() public review = new EventEmitter<JournalEntry[]>();

  @Output() public selectForPreview = new EventEmitter<InformationUnit>();

  @Output() public editBooking = new EventEmitter<any>();

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<JournalEntry>;

  public selection: SelectionModel<JournalEntry>;

  public journalEntryStatus: typeof JournalEntryStatus;

  public paymentInstanceTypes: typeof PaymentInstanceTypes;

  public isReviewed: boolean;

  public ngOnInit(): void {
    this.journalEntryStatus = JournalEntryStatus;
    this.paymentInstanceTypes = PaymentInstanceTypes;
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<JournalEntry>(true, []);
    this.dataSource = new MatTableDataSource<JournalEntry>(this.bookingReviewTableData?.journalEntries);
  }

  public toggle(row: JournalEntry): void {
    this.selection.toggle(row);
    this.isReviewed = this.isJournalEntriesReviwed();
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.review.emit(journalEntries);
  }

  public onSelectForPreview(informationUnit: InformationUnit): void {
    this.selectForPreview.emit(informationUnit);
  }

  public onEditBooking(informationUnit: InformationUnit, journalEntry: JournalEntry): void {
    const paymentInstances = this.paymentInstances.filter(
      ({ informationUnitId }) => informationUnitId === informationUnit?.id,
    );
    this.editBooking.emit({ informationUnit, paymentInstances, journalEntry });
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
      'action',
    ];
  }
}
