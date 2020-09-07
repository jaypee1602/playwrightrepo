import {Component, EventEmitter, Inject, OnDestroy, OnInit, Optional, Output} from '@angular/core';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MAT_DIALOG_DATA} from '@angular/material';
import {FormBuilder, FormGroup} from '@angular/forms';
import {FormService, UtilsService} from '@app/core/services';
import {Observable, Subscription} from 'rxjs';
import {Account, CostCenter, JournalEntry} from '@app/core/models';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {CURRENCY_LIST, DATE_FORMATS} from '@app/constants';

declare interface DialogData {
  accounts$: Observable<Account[]>;
  isLoadingAccounts$: Observable<boolean>;
  taxAccounts$: Observable<Account[]>;
  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  journalEntry: JournalEntry;
}

@Component({
  selector: 'do-edit-journal-entry-dialog',
  templateUrl: './edit-journal-entry-dialog.component.html',
  styleUrls: ['./edit-journal-entry-dialog.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class EditJournalEntryDialogComponent implements OnInit, OnDestroy {

  bookingFormGroup: FormGroup;

  minDate: Date | string;
  maxDate: Date | string;

  taxAccounts: Account[] = [];

  summ = {
    netto: 0,
    ust: 0
  };

  currencyList = CURRENCY_LIST;

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  isTesting = false;

  private subscription: Subscription = new Subscription();

  @Output() onUpdateJournalEntry = new EventEmitter<JournalEntry>();

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public dialogData: DialogData,
    private fb: FormBuilder,
    private formService: FormService,
    private utilsService: UtilsService
  ) {
    this.createInitialForm();
    this.calculateSum();
    if (dialogData) {
      const taxAccountsSubscription = dialogData.taxAccounts$.subscribe(taxAccounts => this.taxAccounts = taxAccounts);
      this.subscription.add(taxAccountsSubscription);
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
    const formSubscription = this.bookingFormGroup.valueChanges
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
    this.subscription.add(formSubscription);

    this.bookingFormGroup.get('taxBookingAccountId').valueChanges.subscribe(value => {
      this.checkUstAmountState(value);
    });
  }

  changeBookingDate(value) {
    console.log('value', value);
    console.log('this.maxDate', this.maxDate);
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.bookingFormGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  changeTaxRate(taxBookingAccountId) {
    const account = this.taxAccounts && this.taxAccounts.find(taxAccount => taxAccount.id === taxBookingAccountId);
    const taxRateValue = account && account.value;
    const netto = this.bookingFormGroup.get('netto').value;
    if (netto) {
      const ustAmount = +(netto * (taxRateValue || 0)).toFixed(2);
      this.bookingFormGroup.get('ustAmount').patchValue(ustAmount);
    }
  }

  changeNetto(netto) {
    const taxBookingAccountId = this.bookingFormGroup.get('taxBookingAccountId').value;
    const account = this.taxAccounts && this.taxAccounts.find(taxAccount => taxAccount.id === taxBookingAccountId);
    const taxRateValue = account && account.value;
    let ustAmount;
    if (account && account.accountNumber !== 1400) {
      ustAmount = +(netto * taxRateValue).toFixed(2);
    } else {
      ustAmount = this.bookingFormGroup.get('ustAmount').value;
    }
    this.bookingFormGroup.get('ustAmount').patchValue(ustAmount);
  }

  checkUstAmountState(taxBookingAccountId) {
    if (taxBookingAccountId) {
      this.bookingFormGroup.controls.ustAmount.enable();
    } else {
      this.bookingFormGroup.controls.ustAmount.patchValue(null);
      this.bookingFormGroup.controls.ustAmount.disable();
    }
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
    const newJournalEntry = this.formService.setJournalEntry(journalEntry, this.taxAccounts);
    this.bookingFormGroup.patchValue(newJournalEntry);
    this.minDate = this.utilsService.dateStringToObject(journalEntry.serviceDateStart);
    this.maxDate = this.utilsService.dateStringToObject(journalEntry.serviceDateEnd);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
