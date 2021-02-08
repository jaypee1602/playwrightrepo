import {Component, EventEmitter, Inject, OnInit, Optional, Output} from '@angular/core';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MAT_DIALOG_DATA} from '@angular/material';
import {FormGroup} from '@angular/forms';
import {FormService, UtilsService} from '@app/core/services';
import {RefObjectService} from '@app/core/services/ref-object.service';
import {Observable} from 'rxjs';
import {Account, CostCenter, JournalEntry, NodeTypeIds} from '@app/core/models';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {CURRENCY_LIST, DATE_FORMATS} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

declare interface DialogData {
  accounts$: Observable<Account[]>;
  isLoadingAccounts$: Observable<boolean>;
  taxAccounts$: Observable<Account[]>;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  journalEntry: JournalEntry;
}

@UntilDestroy()
@Component({
  selector: 'do-edit-journal-entry-dialog',
  templateUrl: './edit-journal-entry-dialog.component.html',
  styleUrls: ['./edit-journal-entry-dialog.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class EditJournalEntryDialogComponent implements OnInit {

  bookingFormGroup: FormGroup;

  minDate: Date | string;
  maxDate: Date | string;

  taxAccounts: Account[] = [];

  summ = {
    netto: 0,
    ust: 0
  };

  currencyList = CURRENCY_LIST;
  isRefObjectTypePerson = false;

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  isTesting = false;


  @Output() onUpdateJournalEntry = new EventEmitter<JournalEntry>();

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: DialogData,
    private formService: FormService,
    private utilsService: UtilsService,
    private refObjectService: RefObjectService
  ) {
    this.createInitialForm();
    this.calculateSum();
    if (dialogData) {
      dialogData.taxAccounts$
        .pipe(untilDestroyed(this))
        .subscribe(taxAccounts => this.taxAccounts = taxAccounts);
      this.setJournalEntry(dialogData.journalEntry);
    }
  }

  ngOnInit() {
  }

  createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankBookingForm();
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
  }

  calculateSum() {
    this.bookingFormGroup.valueChanges
      .pipe(untilDestroyed(this))
      .subscribe(value => {
        const { netto, taxBookingAccountId, ustAmount } = value;
        const account = this.taxAccounts && this.taxAccounts.find(taxAccount => taxAccount.id === taxBookingAccountId);
        if (netto) {
          this.summ = {
            netto,
            ust: ustAmount ? ustAmount : netto * (account ? account.value : 0)
          };
        }
      });

    this.bookingFormGroup.get('taxBookingAccountId').valueChanges
      .pipe(untilDestroyed(this))
      .subscribe(value => {
        this.checkUstAmountState(value);
      });
  }

  changeBookingDate(value) {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.bookingFormGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  changeTaxRate(taxBookingAccountId) {
    this.formService.changeManualBookingTaxRate(taxBookingAccountId, this.taxAccounts, this.bookingFormGroup);
  }

  changeNetto(netto) {
    this.formService.changeManualBookingNetto(netto, this.taxAccounts, this.bookingFormGroup);
  }

  checkUstAmountState(taxBookingAccountId) {
    this.formService.checkManualBookingUstAmountState(taxBookingAccountId, this.bookingFormGroup);
  }

  updateJournalEntry() {
    const journalEntry = this.formService.getJournalEntry(this.bookingFormGroup, this.summ.ust);
    journalEntry.refObjectId = this.dialogData.journalEntry.refObjectId;
    this.onUpdateJournalEntry.emit(journalEntry);
  }

  setJournalEntry(journalEntry) {
    if (!this.bookingFormGroup || !journalEntry) {
      return;
    }
    this.isRefObjectTypePerson = this.refObjectService.getRefObjectType(journalEntry.refObjectId) === NodeTypeIds.RefPerson;
    const newJournalEntry = this.formService.setJournalEntry(journalEntry, this.taxAccounts);
    this.bookingFormGroup.patchValue(newJournalEntry);
    this.minDate = this.utilsService.dateStringToObject(journalEntry.serviceDateStart);
    this.maxDate = this.utilsService.dateStringToObject(journalEntry.serviceDateEnd);
  }

}
