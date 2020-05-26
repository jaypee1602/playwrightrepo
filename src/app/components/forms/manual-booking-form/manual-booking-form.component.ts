import {Component, Input, OnInit, EventEmitter, Output, OnDestroy} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {JournalEntry, Position, Account, CostCenter} from '@app/core/models';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import {Subscription} from 'rxjs';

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

  taxList = [
    { rate: null, label: 'keine', account: null },
    { rate: 0.19, label: '19%', account: 1406 },
    { rate: 0.07, label: '7%', account: 1401 }
  ];

  kontoList: Account[] = [];

  currencyList = [
    { value: 'EUR', label: 'EUR' },
    { value: 'USD', label: 'USD' }
  ];

  bookingFormGroup: FormGroup;

  private subscription: Subscription = new Subscription();

  @Input()
  set accountsList(list: Account[]) {
    this.kontoList = list;
  }

  @Input()
  isLoading = false;

  // temporary solution to preven test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];

  @Output()
  addJournalEntry = new EventEmitter<JournalEntry>();

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.createInitialForm();
    const formSubscription = this.bookingFormGroup.valueChanges
      .subscribe(value => {
        const { netto, taxRate } = value;
        if (netto) {
          this.summ = {
            netto,
            ust: netto * taxRate
          };
        }
      });
    this.subscription.add(formSubscription);
  }

  createInitialForm() {
    this.bookingFormGroup = this.fb.group({
      konto: [null, Validators.required],
      gegenKonto: [null, Validators.required],
      netto: [null, Validators.required],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      bookingNote1: [null],
      bookingNote2: [null],
      currency: ['EUR'],
      taxRate: [null],
      date: [null],
      credit: [false],
      cost1: this.fb.group({
        id: [null],
        name: [null]
      }),
      cost2: this.fb.group({
        id: [null],
        name: [null]
      }),
    });
  }

  resetForm() {
    if (this.bookingFormGroup) {
      this.bookingFormGroup.reset();
      this.bookingFormGroup.clearValidators();
      this.bookingFormGroup.patchValue({ currency: 'EUR' });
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
      taxRate,
      konto,
      gegenKonto,
      cost1,
      cost2,
      serviceDateStart,
      serviceDateEnd,
      date,
      currency,
      bookingNote1,
      bookingNote2
    } = this.bookingFormGroup.value;

    const debitPositions: Position[] = [];
    const creditPositions: Position[] = [];

    const baseObject = {
      serviceDateStart: serviceDateStart.format('YYYY-MM-DD'),
      serviceDateEnd: serviceDateEnd ? serviceDateEnd.format('YYYY-MM-DD') : null,
      bookingNote1,
      bookingNote2
    };

    if (credit) {
      debitPositions.push({ ...baseObject, account: gegenKonto, amount: taxRate ? netto + this.summ.ust : netto } as Position);
      creditPositions.push({ ...baseObject, account: konto, amount: netto, } as Position);

      if (taxRate) {
        creditPositions.push({
          ...baseObject,
          account: this.taxList.find(tax => tax.rate === taxRate).account,
          amount: +this.summ.ust.toFixed(2),
        } as Position);
      }
    } else {
      debitPositions.push({ ...baseObject, account: konto, amount: netto, } as Position);
      creditPositions.push({ ...baseObject, account: gegenKonto, amount: taxRate ? netto + this.summ.ust : netto } as Position);

      if (taxRate) {
        debitPositions.push({
          ...baseObject,
          account: this.taxList.find(tax => tax.rate === taxRate).account,
          amount: +this.summ.ust.toFixed(2),
        } as Position);
      }
    }

    this.addJournalEntry.emit({
      bookingDate: date ? date.format('YYYY-MM-DD') : null,
      costCenter1Id: cost1.id,
      costCenter2Id: cost2.id,
      currency,
      debitPositions,
      creditPositions,
      sourceType: 'MANUAL_BOOKING'
    } as JournalEntry);

    this.clearDates();
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
