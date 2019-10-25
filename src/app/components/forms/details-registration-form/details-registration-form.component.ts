import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {Account} from '@app/core/models';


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
  selector: 'do-details-registration-form',
  templateUrl: './details-registration-form.component.html',
  styleUrls: ['./details-registration-form.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class DetailsRegistrationFormComponent implements OnInit {

  minDate: Date;
  maxDate: Date;

  summ = {
    netto: 0,
    ust: 0
  };

  taxList = [
    {id: 1406, value: 0.19, name: '19%'},
    {id: 1401, value: 0.07, name: '7% '}
  ];

  kontoList: Account[] = [];

  currencyList = [
    { id: 1, name: 'EUR'}
  ];

  _formGroup: FormGroup;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      this._formGroup.get('positions').valueChanges
        .subscribe(value => {
          this.summ = value.reduce((initSumm, {netto, ust}) => {
            const summ = {
              netto: initSumm.netto + netto,
              ust: initSumm.ust + ust
            };
            this.onChangeNetto.emit(summ.netto);
            return summ;
          }, {netto: 0, ust: 0});
        });
    }
  }

  @Input()
  set defaultCost1(cost: any) {
    this.setDefaultCost(cost, 'costCenter1');
  }

  @Input()
  set defaultCost2(cost: any) {
    this.setDefaultCost(cost, 'costCenter2');
  }

  @Input() set accounts(list: Account[]) {
    if (list) {
      this.kontoList = list;
    }
  }

  @Input() isLoading: boolean;

  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onChangeNetto = new EventEmitter<number>();

  setDefaultCost(cost, name) {
    if (!cost) {
      return;
    }
    this[name] = cost;
    if ((this._formGroup.get('positions') as FormArray).length === 1) {
      this.setValue(name, cost, 0);
    }
  }

  constructor(private fb: FormBuilder) {
  }

  ngOnInit() {
  }

  setValue(key, value, index) {
    (this._formGroup.controls.positions as FormArray).at(index).patchValue({[key]: value});
  }

  removePosition(position, index) {
    if (position.controls.id && position.controls.id.value) {
      this.onDeleteJournalEntry.emit(position.controls.id.value);
    } else {
      (this._formGroup.get('positions') as FormArray).removeAt(index);
    }
  }

  get position() {
    return this.fb.group({
      konto: [null, Validators.required],
      kontoName: [null],
      netto: [null, Validators.required],
      taxRate: this.fb.group({
        id: [null],
        name: [null]
      }),
      costCenter1: this.fb.group({
        id: [null],
        name: [null]
      }),
      costCenter2: this.fb.group({
        id: [null],
        name: [null]
      }),
      ust: [null],
      betrag: [null]
    });
  }

  addPosition(): void {
    (this._formGroup.get('positions') as FormArray).push(this.position);
  }

  changeUst(value, index) {
    const netto = (this._formGroup.controls.positions as FormArray).at(index).get('netto').value;
    this.setValue('betrag', (+value + (netto || 0)), index);
  }

  changeNetto(netto, index) {
    const taxRate = (this._formGroup.controls.positions as FormArray).at(index).get('taxRate').value;
    const ust = +(netto * (taxRate && taxRate.value || 0)).toFixed(2);
    this.setValue('ust', ust, index);
    this.setValue('betrag', ((+netto || 0) + (ust || 0)), index);
  }

  changeTaxRate(tax, index) {
    const taxRate = tax && this.taxList.find(rate => rate.id === tax);
    const taxRateValue = taxRate && taxRate.value;
    this.setValue('taxRate', {name: taxRate && taxRate.name}, index);
    const netto = (this._formGroup.controls.positions as FormArray).at(index).get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRateValue || 0)).toFixed(2);
      this.setValue('ust', ust, index);
      this.setValue('betrag', netto + ust, index);
    }
  }
}
