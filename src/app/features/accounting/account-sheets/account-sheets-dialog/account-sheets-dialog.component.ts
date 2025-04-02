import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { EditBookingDialogComponent } from '../../bookings-review/edit-booking-dialog/edit-booking-dialog.component';
import { ActivatedRoute, Router } from '@angular/router';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { JournalEntryOrderBy } from '../account-sheets.interface';
import { privateDecrypt } from 'crypto';
import { JournalEntryService } from '@app/shared/services/local';
import { numberParameter, stringParameter } from '../utils';
import { AccountSheetsService } from '../account-sheets.service';

@Component({
    selector: 'app-account-sheets-dialog',
    template: `<div></div>`,
})
export class AccountSheetsDialogComponent implements OnInit {

    private editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>;
    private refObjectId: number;
    private journalEntryId: number;
    private dateType: string;
    private journalEntry: any;

    constructor(
        private queryParameter: QueryParameterService<{ orderBy: string; }>,
        private dialog: MatDialog,
        private route: ActivatedRoute,
        private router: Router,
        private service: AccountSheetsService
    ) {
        this.refObjectId = numberParameter(this.route.snapshot.queryParams.unitId, 0);
        this.journalEntryId = numberParameter(this.route.snapshot.params.id, 0)
        this.dateType = stringParameter(this.queryParameter.getParam('orderBy'), JournalEntryOrderBy.DOCUMENT_DATE);
    }

    ngOnInit(): void {
        this.service.getJournalEntryById(this.journalEntryId).subscribe((journalEntry) => {
            this.editBookingDialogRef = this.dialog.open(EditBookingDialogComponent, {
                width: '95vw',
                maxWidth: '95vw',
                height: '95vh',
                maxHeight: '95vh',
                panelClass: [''],
                data: {
                    refObjectId: this.refObjectId,
                    journalEntry,
                    disableNextNavigation: true,
                    disablePrevNavigation: true,
                    dateType: this.dateType,
                    paymentInstances: [],
                },
            });

            this.editBookingDialogRef.afterClosed().subscribe(() => {
                this.router.navigate(
                    [{ outlets: { modal: null } }],
                    {
                        relativeTo: this.route.parent,
                        queryParamsHandling: 'preserve'
                    }
                );
            });

        });


        // this.editBookingDialogRefCallbacks(refObjectId, date, paginator);

    }

}