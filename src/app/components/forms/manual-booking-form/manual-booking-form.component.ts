import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { JournalEntry, Position, Account } from '@app/core/models';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material';


export const DATE_FORMATS = {
  parse: {
    dateInput: 'DD.MM.YYYY',
  },
  display: {
    dateInput: 'DD.MM.YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'do-manual-booking-form',
  templateUrl: './manual-booking-form.component.html',
  styleUrls: ['./manual-booking-form.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class ManualBookingFormComponent implements OnInit {

  cost1 = null;
  cost2 = null;

  isDebit = false;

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

  @Input()
  set accountsList(list: Account[]) {
    this.kontoList = list;
  }

  @Input()
  isLoading = false;

  @Output()
  addJournalEntry = new EventEmitter<JournalEntry>();

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.createInitialForm();
    this.bookingFormGroup.valueChanges
        .subscribe(value => {
          const { netto, taxRate } = value;
          if (netto) {
            this.summ = {
              netto,
              ust: netto * taxRate
            };
          }
        });
  }

  setValue(key, value) {
    this.bookingFormGroup.patchValue({[key]: value});
  }

  createInitialForm() {
    this.bookingFormGroup = this.fb.group({
      konto: [null, Validators.required],
      gegenKonto: [null, Validators.required],
      netto: [null, Validators.required],
      serviceDateStart: [null, Validators.required],
      serviceDateEnd: [null],
      bookingNote1: [null],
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
      bookingNote1
    } = this.bookingFormGroup.value;

    const debitPositions: Position[] = [];
    const creditPositions: Position[] = [];

    const baseObject = {
        serviceDateStart: serviceDateStart.toISOString(),
        serviceDateEnd: serviceDateEnd ? serviceDateEnd.toISOString() : null,
        bookingDate: date ? date.toISOString() : null,
        costCenterId1: cost1.id,
        costCenterId2: cost2.id,
        bookingNote1
    };

    if (credit) {
      debitPositions.push({ ...baseObject, account: gegenKonto, amount: taxRate ? netto + this.summ.ust : netto } as Position);
      creditPositions.push({ ...baseObject, account: konto, amount: netto, } as Position);

      if (taxRate) {
        creditPositions.push({
          ...baseObject,
          account: this.taxList.find(tax => tax.rate === taxRate).account,
          amount: this.summ.ust,
        } as Position);
      }
    } else {
      debitPositions.push({ ...baseObject, account: konto, amount: netto, } as Position);
      creditPositions.push({ ...baseObject, account: gegenKonto, amount: taxRate ? netto + this.summ.ust : netto } as Position);

      if (taxRate) {
        debitPositions.push({
          ...baseObject,
          account: this.taxList.find(tax => tax.rate === taxRate).account,
          amount: this.summ.ust,
        } as Position);
      }
    }

    this.addJournalEntry.emit({
      currency,
      debitPositions,
      creditPositions,
    } as JournalEntry);
  }
}
