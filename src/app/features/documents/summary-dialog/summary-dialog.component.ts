import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material/dialog';
import {CostCenter, InformationUnit, Partner, JournalEntry, InfoUnitStatus} from '@app/core/models';
import {Observable} from 'rxjs';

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
  styleUrls: ['./summary-dialog.component.scss']
})
export class SummaryDialogComponent implements OnInit {

  infoUnit: InformationUnit;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  partner: Partner;
  journalEntries = [];
  accounts$: Observable<Account[]>;
  status = InfoUnitStatus;

  constructor(
    @Inject(MAT_DIALOG_DATA) public dialogData: DialogData
  ) {
    this.infoUnit = dialogData.infoUnit;
    this.costCenters1$ = dialogData.costCenters1$;
    this.costCenters2$ = dialogData.costCenters2$;
    this.partner = dialogData.partner;
    this.accounts$ = dialogData.accounts$;
    if (dialogData && dialogData.journalEntries$) {
      dialogData.journalEntries$.subscribe(journalEntries => {
        if (journalEntries && journalEntries.length) {
          journalEntries.forEach((item: any) => {
            item.debitPositions = item.debitPositions || [{}];
            item.creditPositions = item.creditPositions || [{}];
            const target = {
              konto: item.debitPositions[0].bookingAccountId,
              netto: item.debitPositions[0].amount,
              betrag: item.creditPositions[0].amount,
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

  ngOnInit() {
  }

}
