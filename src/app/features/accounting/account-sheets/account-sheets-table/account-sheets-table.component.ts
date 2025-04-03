import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { map, Observable } from 'rxjs';

type JournalEntry = any;

export interface LineItem {
    index: number,
    entryId: string | number,
    id: string | number,
    status?: string,
    amount?: number,
    taxType?: string,
    vatType?: string,
    type?: string,
    contraAccount?: string,
    title?: string,
    invoiceNumber?: string,
    documentDate?: string,
    serviceDate?: string,
    preliminaryVatReturnDate?: string,
    costCenter1Id?: string,
    costCenter2Id?: string,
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

const positionToLineItem = (entry: JournalEntry, position: JournalEntryPosition, type: string, index: number) => {
    return {
        index,
        type,
        entryId: entry.id,
        id: position.id,
        status: entry.status,
        amount: position.amount,
        taxType: entry.taxType,
        vatType: entry.vatType,
        contraAccount: entry.contraAccount?.number,
        title: entry.contraAccount?.name,
        invoiceNumber: entry.paymentInstance?.document?.invoiceNumber,
        documentDate: entry.documentDate,
        serviceDate: {
            start: entry.serviceDateStart,
            end: entry.serviceDateStart !== entry.serviceDateEnd ? entry.serviceDateEnd : false,
        },
        preliminaryVatReturnDate: entry.preliminaryVatReturnDate,
        costCenter1Id: entry.costCenter1Id,
        costCenter2Id: entry.costCenter2Id,
    };
}

@UntilDestroy()
@Component({
    selector: 'do-account-sheets-table',
    styleUrl: 'account-sheets-table.component.scss',
    templateUrl: 'account-sheets-table.component.html',
})
export class AccountSheetsTableComponent {

    @Input()
    data: Observable<JournalEntry[]>;

    @Output()
    onSelectionChange = new EventEmitter<(string | number)[]>();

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

    constructor(private router: Router, private route: ActivatedRoute, private translate: TranslateService) { }

    ngOnInit(): void {
        this.data
            .pipe(
                untilDestroyed(this),
                map((data) => data.map((entry, index) => {
                    const creditItems = entry.creditPositions.map((credit) => positionToLineItem(entry, credit, JournalEntryPositionType.CREDIT, index));
                    const debitItems = entry.debitPositions.map((debit) => positionToLineItem(entry, debit, JournalEntryPositionType.DEBIT, index));
                    return [...creditItems, ...debitItems].flat();
                })))
            .subscribe((data: any[][]) => {
                this.dataSource.data = data.flat();
            });

        this.selection.changed
            .pipe(untilDestroyed(this))
            .subscribe(() => {
                const selected = this.selection.selected.map((item) => item.id);
                this.onSelectionChange.emit(selected);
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
            this.selection.clear()
        } else {
            this.dataSource.data.forEach(row => this.selection.select(row));
        }
    }

    /**
     * Opens the bookings modal for the line item
     * @param e {LineItem} the line item to display
     */
    onClick(e: LineItem) {
        this.router.navigate(
            [{ outlets: { modal: ['bookings', e.entryId] } }],
            {
                relativeTo: this.route,
                queryParamsHandling: 'preserve',
                state: {
                    title: this.translate.instant("basicEntities.booking"),
                    close: this.translate.instant("actions.close"),
                }
            }
        );
    }

}
