import Debounce from 'debounce-decorator';
import {Component, Input, OnInit, EventEmitter, Output, OnDestroy} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {JournalEntry, Account, CostCenter} from '@app/core/models';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {CURRENCY_LIST, DATE_FORMATS} from '@app/constants';
import {Subscription} from 'rxjs';
import {FormService, UtilsService} from '@app/core/services';

@Component({
  selector: 'do-manual-booking-form',
  templateUrl: './manual-booking-form.component.html',
  styleUrls: ['./manual-booking-form.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class ManualBookingFormComponent implements OnInit, OnDestroy {

  minDate: Date;
  maxDate: Date;
  detailsIsVisible = false;
  useStoredJournalEntry = false;
  ignoreJournalEntryOnce = false;

  summ = {
    netto: 0,
    ust: 0
  };

  currencyList = CURRENCY_LIST;

  bookingFormGroup: FormGroup;
  currentJournalEntry: JournalEntry;

  private subscription: Subscription = new Subscription();

  @Input() accounts: Account[] = [];

  @Input() taxAccounts: Account[];

  @Input() isLoading = false;

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input() isTesting = false;

  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];

  @Input() set journalEntry(journalEntry: JournalEntry) {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
    }
    this.accounts = [...this.accounts]; // clear filtered accounts
    this.currentJournalEntry = journalEntry;
    this.ignoreJournalEntryOnce = true;
    this.setJournalEntry(journalEntry);
  }

  @Output() onUpsertJournalEntry = new EventEmitter<JournalEntry>();
  @Output() onResetForm = new EventEmitter();

  constructor(
    private fb: FormBuilder,
    private formService: FormService,
    private utilsService: UtilsService
  ) {}

  ngOnInit() {
    this.createInitialForm();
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
        this.makeCurrentJournalEntry();
      });
    this.subscription.add(formSubscription);

    this.bookingFormGroup.get('taxBookingAccountId').valueChanges.subscribe(value => {
      this.checkUstAmountState(value);
      this.makeCurrentJournalEntry();
    });
  }

  createInitialForm() {
    this.bookingFormGroup = this.formService.getBlankBookingForm();
    this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
  }

  resetForm() {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.formService.setDefaultBookingFormValues(this.bookingFormGroup);
      this.summ = { netto: 0, ust: 0 };
    }
    this.onResetForm.emit();
    this.clearDates();
    this.currentJournalEntry = null;
    this.useStoredJournalEntry = false;
    this.detailsIsVisible = false;
  }

  changeBookingDate(value) {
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

  handleJournalEntryChange(journalEntry: JournalEntry) {
    this.currentJournalEntry = journalEntry;
    this.useStoredJournalEntry = true;
  }

  @Debounce(5)
  private makeCurrentJournalEntry() {
    if (!this.ignoreJournalEntryOnce) {
      this.currentJournalEntry = this.formService.getJournalEntry(this.bookingFormGroup, this.summ.ust);
    }
    // telling submit handler to use newly created journal entry instead of stored one
    this.useStoredJournalEntry = false;
    this.ignoreJournalEntryOnce = false;
  }

  upsertJournalEntry() {
    if (!this.useStoredJournalEntry) {
      this.makeCurrentJournalEntry();
    }
    this.onUpsertJournalEntry.emit(this.currentJournalEntry);

    this.resetForm();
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

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
