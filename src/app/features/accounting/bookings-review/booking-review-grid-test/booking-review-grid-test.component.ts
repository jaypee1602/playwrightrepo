import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { JournalEntry, JournalEntryStatus, PaymentInstanceTypes } from '@app/core/models';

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

  @Output() public review = new EventEmitter<JournalEntry[]>();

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
