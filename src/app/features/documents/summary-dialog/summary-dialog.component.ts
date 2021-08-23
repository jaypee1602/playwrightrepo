import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  CostCenter,
  InformationUnit,
  Partner,
  JournalEntry,
  InfoUnitStatus,
  Account,
} from '@app/core/models';
import { Observable } from 'rxjs';
import { FormService } from '@app/core/services';

declare interface DialogData {
  infoUnit: InformationUnit;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  partner: Partner;
  journalEntries$: Observable<JournalEntry[]>;
  accounts$: Observable<Account[]>;
  isRefObjectTypePerson: boolean;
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

  isRefObjectTypePerson: boolean;

  constructor(@Inject(MAT_DIALOG_DATA) public dialogData: DialogData, private formService: FormService) {
    this.infoUnit = dialogData.infoUnit;
    this.costCenters1$ = dialogData.costCenters1$;
    this.costCenters2$ = dialogData.costCenters2$;
    this.partner = dialogData.partner;
    this.isRefObjectTypePerson = dialogData.isRefObjectTypePerson;

    if (dialogData && dialogData.journalEntries$) {
      dialogData.journalEntries$.subscribe((journalEntries) => {
        if (journalEntries && journalEntries.length) {
          this.journalEntries = journalEntries.map((item) => this.formService.setJournalEntry(item));
        }
      });
    } else {
      this.journalEntries = [];
    }
  }
}
