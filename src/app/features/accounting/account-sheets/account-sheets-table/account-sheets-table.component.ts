import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { map, Observable } from 'rxjs';

type JournalEntry = any;

export interface LineItem {
  index: number;
  entryId: string | number;
  id: string | number;
  status?: string;
  amount?: number;
  taxType?: string;
  vatType?: string;
  type?: string;
  contraAccount?: string;
  title?: string;
  invoiceNumber?: string;
  documentDate?: string;
  serviceDate?: string;
  preliminaryVatReturnDate?: string;
  costCenter1Id?: string;
  costCenter2Id?: string;
}

enum JournalEntryPositionType {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT',
}

interface JournalEntryPosition {
  id: string | number;
  type: JournalEntryPositionType;
  journalEntryId: string | number;
  bookingaccountNumber: string | number;
  amount: number;
}

const positionToLineItem = (entry: JournalEntry, index: number) => {
    return {
        index,
        type: entry.type,
        entryId: entry.journalEntry.id,
        id: entry.id,
        status: entry.journalEntry?.status,
        amount: entry.amount,
        taxType: entry.journalEntry?.taxType,
        vatType: entry.journalEntry?.vatType,
        contraAccount: entry.journalEntry?.contraAccount?.number,
        title: entry.journalEntry?.contraAccount?.name,
        invoiceNumber: entry.journalEntry?.paymentInstance?.document?.invoiceNumber,
        documentDate: entry.journalEntry?.documentDate,
        serviceDate: {
            start: entry.journalEntry?.serviceDateStart,
            end: entry.journalEntry?.serviceDateStart !== entry.journalEntry?.serviceDateEnd ? entry.journalEntry?.serviceDateEnd : false,
        },
        preliminaryVatReturnDate: entry.journalEntry?.preliminaryVatReturnDate,
        costCenter1Id: entry.journalEntry?.costCenter1Id,
        costCenter2Id: entry.journalEntry?.costCenter2Id,
    };
}

@UntilDestroy()
@Component({
  selector: 'do-account-sheets-table',
  styleUrl: 'account-sheets-table.component.scss',
  templateUrl: 'account-sheets-table.component.html',
})
export class AccountSheetsTableComponent implements OnInit {
  @Input()
  data: Observable<JournalEntry[]>;

  @Output()
  selectionChangeEmit = new EventEmitter<(string | number)[]>();

  dataSource: MatTableDataSource<LineItem> = new MatTableDataSource<LineItem>();

  displayedColumns: string[] = [
    'select',
    'status',
    'amount',
    'taxType',
    'vatType',
    'type',
    'contraAccount',
    'title',
    'invoiceNumber',
    'documentDate',
    'serviceDate',
    'preliminaryVatReturnDate',
    'costCenter1Id',
    'costCenter2Id',
  ];

  selection = new SelectionModel<LineItem>(true, []);

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private translate: TranslateService,
  ) {}

    ngOnInit(): void {
        this.data
            .pipe(
                untilDestroyed(this),
                map((data) => data.map((entry, index) => {
                    return positionToLineItem(entry, index);
                    // const creditItems = entry.creditPositions.map((credit) => positionToLineItem(entry, credit, JournalEntryPositionType.CREDIT, index));
                    // const debitItems = entry.debitPositions.map((debit) => positionToLineItem(entry, debit, JournalEntryPositionType.DEBIT, index));
                    // return [...creditItems, ...debitItems].flat();
                })))
            .subscribe((data: any[]) => {
                this.dataSource.data = data;
            });

    this.selection.changed.pipe(untilDestroyed(this)).subscribe(() => {
      const selected = this.selection.selected.map((item) => item.id);
      this.selectionChangeEmit.emit(selected);
    });
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected == numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach((row) => this.selection.select(row));
    }
  }

  /**
   * Opens the bookings modal for the line item
   * @param e {LineItem} the line item to display
   */
  onClick(e: LineItem) {
    this.router.navigate([{ outlets: { modal: ['bookings', e.entryId] } }], {
      relativeTo: this.route,
      queryParamsHandling: 'preserve',
      state: {
        title: this.translate.instant('basicEntities.booking'),
        close: this.translate.instant('actions.close'),
      },
    });
  }
}
