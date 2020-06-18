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

  summ = {
    netto: 0,
    ust: 0
  };

  _taxAccounts: Account[] = [];

  currencyList = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' }
  ];

  bookingFormGroup: FormGroup;

  private subscription: Subscription = new Subscription();

  @Input() accounts: Account[] = [];

  @Input() set taxAccounts(accounts: Account[]) {
    this._taxAccounts = accounts.filter(item => item.label !== 'eigene');
  }

  @Input()
  isLoading = false;

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];

  @Output()
  addJournalEntry = new EventEmitter<JournalEntry>();

  constructor(
    private fb: FormBuilder,
    private formService: FormService
  ) {}

  ngOnInit() {
    this.createInitialForm();
    const formSubscription = this.bookingFormGroup.valueChanges
      .subscribe(value => {
        const { netto, taxBookingAccountId } = value;
        const account = this._taxAccounts && this._taxAccounts.find(taxAccount => taxAccount.id === taxBookingAccountId);
        if (netto) {
          this.summ = {
            netto,
            ust: netto * (account ? account.value : 0)
          };
        }
      });
    this.subscription.add(formSubscription);
  }

  createInitialForm() {
    this.bookingFormGroup = this.fb.group({
      documentDate: [null, Validators.required],
      konto: [null, Validators.required],
      gegenKonto: [null, Validators.required],
      netto: [null, Validators.required],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      currency: ['EUR'],
      taxBookingAccountId: [null],
      credit: [false],
      costCenter1Id: [null],
      costCenter2Id: [null],
      preliminaryVatReturnDate: this.fb.group({
        year: [null, Validators.required],
        month: [null, Validators.required]
      }),
    });
    this.setPreliminaryVatReturnDate();
  }

  resetForm() {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.bookingFormGroup.patchValue({ currency: 'EUR' });
      this.setPreliminaryVatReturnDate();
      this.summ = { netto: 0, ust: 0 };
    }
    this.clearDates();
  }

  changeBookingDate(value) {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.bookingFormGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  createBooking() {
    const {
      credit,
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

    if (credit) {
      debitPositions.push({
        ...baseObject,
        bookingAccountId: gegenKonto,
        amount: taxBookingAccountId ? +(netto + this.summ.ust).toFixed(2) : netto
      } as Position);
      creditPositions.push({...baseObject, bookingAccountId: konto, amount: netto} as Position);

      if (taxBookingAccountId) {
        creditPositions.push({
          ...baseObject,
          bookingAccountId: taxBookingAccountId,
          amount: +this.summ.ust.toFixed(2),
        } as Position);
      }
    } else {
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
    }

    this.addJournalEntry.emit({
      documentDate: documentDate.format('YYYY-MM-DD'),
      serviceDateStart: serviceDateStart.format('YYYY-MM-DD'),
      serviceDateEnd: serviceDateEnd ? serviceDateEnd.format('YYYY-MM-DD') : null,
      preliminaryVatReturnDate: this.formService.getPreliminaryVatReturnDate(preliminaryVatReturnDate),
      costCenter1Id,
      costCenter2Id,
      currency,
      debitPositions,
      creditPositions,
      sourceType: 'MANUAL_BOOKING'
    } as JournalEntry);

    this.clearDates();
  }

  setPreliminaryVatReturnDate() {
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
