import {Component, Input, OnInit, EventEmitter, Output, OnDestroy} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {JournalEntry, Position, Account, CostCenter} from '@app/core/models';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import {Subscription} from 'rxjs';
import {FormService} from '@app/core/services';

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

  summ = {
    netto: 0,
    ust: 0
  };

  currencyList = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' }
  ];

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
      this.setDefaultFormValues();
    }
    this.accounts = [...this.accounts]; // clear filtered accounts
    this.currentJournalEntry = journalEntry;
    this.setJournalEntry(journalEntry);
  }

  @Output() onUpsertJournalEntry = new EventEmitter<JournalEntry>();
  @Output() onResetForm = new EventEmitter();

  constructor(
    private fb: FormBuilder,
    private formService: FormService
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
    this.bookingFormGroup = this.fb.group({
      id: [null],
      documentDate: [null, Validators.required],
      konto: [null, Validators.required],
      gegenKonto: [null, Validators.required],
      netto: [null, [Validators.required, Validators.min(0.1)]],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      currency: [null],
      taxBookingAccountId: [null],
      ustAmount: [{value: null, disabled: true}],
      costCenter1Id: [null],
      costCenter2Id: [null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, Validators.required],
        month: [null, Validators.required]
      }),
    });
    this.setDefaultFormValues();
  }

  resetForm() {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.setDefaultFormValues();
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

  private makeCurrentJournalEntry() {
    if (this.bookingFormGroup.invalid) {
      return;
    }

    const {
      id,
      netto,
      taxBookingAccountId,
      konto,
      gegenKonto,
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      documentDate,
      currency,
      bookingNote1,
      bookingNote2,
      preliminaryVatReturnDate
    } = this.bookingFormGroup.value;

    const debitPositions: Position[] = [];
    const creditPositions: Position[] = [];

    const baseObject = {
      bookingNote1,
      bookingNote2
    };

    debitPositions.push({...baseObject, bookingAccountId: konto, amount: netto} as Position);
    creditPositions.push({
      ...baseObject,
      bookingAccountId: gegenKonto,
      amount: taxBookingAccountId ? +(netto + this.summ.ust).toFixed(2) : netto
    } as Position);

    if (taxBookingAccountId) {
      debitPositions.push({
        ...baseObject,
        bookingAccountId: taxBookingAccountId,
        amount: +this.summ.ust.toFixed(2),
      } as Position);
    }

    this.currentJournalEntry = {
      id,
      documentDate: this.formService.formatDate(documentDate),
      serviceDateStart: this.formService.formatDate(serviceDateStart),
      serviceDateEnd: this.formService.formatDate(serviceDateEnd),
      preliminaryVatReturnDate: this.formService.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
      costCenter1Id,
      costCenter2Id,
      currency,
      debitPositions,
      creditPositions,
      sourceType: 'MANUAL_BOOKING'
    } as JournalEntry;

    // telling submit handler to use newly created journal entry instead of stored one
    this.useStoredJournalEntry = false;
  }

  upsertJournalEntry() {
    if (!this.useStoredJournalEntry) {
      this.makeCurrentJournalEntry();
    }
    this.onUpsertJournalEntry.emit(this.currentJournalEntry);

    this.resetForm();
  }

  setJournalEntry(entry) {
    if (!this.bookingFormGroup || !entry) {
      return;
    }

    const {
      id,
      currency,
      documentDate,
      preliminaryVatReturnDate,
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      creditPositions,
      debitPositions,
    } = entry;

    let taxBookingAccountId;
    let netto;
    let konto;
    let gegenKonto;
    let ustAmount;

    // allowing tax position to be at any place inside the debitPositions array
    const taxAccountIndex = this.taxAccounts && debitPositions.findIndex(position =>
      this.taxAccounts.some(account => account.id === position.bookingAccountId));

    if (taxAccountIndex > -1) {
      netto = debitPositions[0].amount;
      konto = debitPositions[0].bookingAccountId;
      gegenKonto = creditPositions[0].bookingAccountId;
      taxBookingAccountId = debitPositions[taxAccountIndex].bookingAccountId;
      ustAmount = debitPositions[taxAccountIndex].amount;
    } else {
      netto = creditPositions[0].amount;
      konto = debitPositions[0].bookingAccountId;
      gegenKonto = creditPositions[0].bookingAccountId;
    }

    const journalEntry = {
      id,
      currency,
      documentDate,
      preliminaryVatReturnDate: this.formService.setPreliminaryVatReturnDate(preliminaryVatReturnDate),
      serviceDateStart,
      serviceDateEnd,
      costCenter1Id,
      costCenter2Id,
      bookingNote1: creditPositions[0].bookingNote1,
      bookingNote2: creditPositions[0].bookingNote2,
      netto,
      konto,
      gegenKonto,
      taxBookingAccountId,
      ustAmount
    };
    this.bookingFormGroup.patchValue(journalEntry);
  }

  setDefaultFormValues() {
    this.bookingFormGroup.patchValue({ currency: 'EUR' });
    this.bookingFormGroup.get('preliminaryVatReturnDate').patchValue(this.formService.getCurrYearMonth());
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
