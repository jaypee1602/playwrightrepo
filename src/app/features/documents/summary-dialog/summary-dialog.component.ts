import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  CostCenter,
  InformationUnit,
  Partner,
  JournalEntry,
  InfoUnitStatus,
  Position,
} from '@app/core/models';
import { Observable } from 'rxjs';

declare interface DialogData {
  infoUnit: InformationUnit;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  partner: Partner;
  journalEntries$: Observable<JournalEntry[]>;
  accounts$: Observable<Account[]>;
}

@Component({
  selector: 'do-summary-dialog',
  templateUrl: './summary-dialog.component.html',
  styleUrls: ['./summary-dialog.component.scss'],
})
export class SummaryDialogComponent {
  infoUnit: InformationUnit;

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  partner: Partner;

  journalEntries = [];

  status = InfoUnitStatus;

  constructor(@Inject(MAT_DIALOG_DATA) public dialogData: DialogData) {
    this.infoUnit = dialogData.infoUnit;
    this.costCenters1$ = dialogData.costCenters1$;
    this.costCenters2$ = dialogData.costCenters2$;
    this.partner = dialogData.partner;

    if (dialogData && dialogData.journalEntries$) {
      dialogData.journalEntries$.subscribe((journalEntries) => {
        if (journalEntries && journalEntries.length) {
          journalEntries.forEach((item: JournalEntry) => {
            const debitPositions = item.debitPositions || [{} as Position];
            const creditPositions = item.creditPositions || [{} as Position];
            const target = {
              konto: debitPositions[0].bookingAccountId,
              netto: debitPositions[0].amount,
              betrag: creditPositions[0].amount,
              costCenter1Id: item.costCenter1Id,
              costCenter2Id: item.costCenter2Id,
              currency: item.currency,
            };
            this.journalEntries.push(target);
          });
        }
      });
    } else {
      this.journalEntries = [];
    }
  }
}
