import { Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { JournalEntry } from '@app/core/models';
// in progress
// should be replace do-booking-review-grid
@Component({
  selector: 'do-booking-review-grid-test',
  templateUrl: './booking-review-grid-test.component.html',
  styleUrls: ['./booking-review-grid-test.component.scss'],
})
export class BookingReviewGridTestComponent implements OnInit {
  @Input() public bookingReviewTableData: {
    date: string;
    journalEntries: JournalEntry[];
    type: string;
  };

  public displayedColumns: string[];

  public dataSource: MatTableDataSource<JournalEntry[]>;

  public selection: SelectionModel<any>;

  public ngOnInit(): void {
    this.displayedColumns = this.getDisplayedColumns();
    this.selection = new SelectionModel<any>(true, []);
    this.dataSource = new MatTableDataSource<any>(this.bookingReviewTableData?.journalEntries);
  }

  public toggle(row: JournalEntry[]): void {
    this.selection.toggle(row);
  }

  private getDisplayedColumns(): string[] {
    return [
      'select',
      'status',
      'preview',
      'type',
      'totalAmount',
      'konto',
      'gegenKonto',
      'invoiceNumber',
      'created',
      'costCenter',
      'action',
    ];
  }
}
