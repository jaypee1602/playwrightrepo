import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';


export const DATE_FORMATS = {
  parse: {
    dateInput: 'YYYY-MM-DD',
  },
  display: {
    dateInput: 'YYYY-MM-DD',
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

  cost1;
  cost2;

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

  kontoList = [
    {id: 1, name: 'Miete'},
    {id: 2, name: 'Heizung'},
    {id: 3, name: 'Versicherungen'},
    {id: 4, name: 'Werbekosten'}
  ];

  currencyList = [
    { id: 1, name: 'EUR'}
  ];

  _formGroup: FormGroup;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      this._formGroup.get('positions').valueChanges
        .subscribe(value => {
          this.summ = value.reduce((summ, {netto, ust}) => {
            return {
              netto: summ.netto + netto,
              ust: summ.ust + ust
            };
          }, {netto: 0, ust: 0});
        });
    }
  }

  @Input()
  set defaultCost1(cost: any) {
    this.setDefaultCost(cost, 'costCenterId1');
  }

  @Input()
  set defaultCost2(cost: any) {
    this.setDefaultCost(cost, 'costCenterId2');
  }

  @Output() onDeleteJournalEntry = new EventEmitter<any>();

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
    if (position.controls.id) {
      this.onDeleteJournalEntry.emit(position.controls.id.value);
    } else {
      (this._formGroup.get('positions') as FormArray).removeAt(index);
    }
  }

  get position() {
    return this.fb.group({
      konto: [null, Validators.required],
      netto: [null, Validators.required],
      taxRate: [null],
      costCenterId1: [null],
      costCenterId2: [null],
      ust: [null],
      betrag: [null],
      currency: ['EUR', Validators.required]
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
    this.setValue('betrag', (+netto + (ust || 0)), index);
  }

  changeTaxRate(tax, index) {
    const taxRate = tax && tax.value;
    const netto = (this._formGroup.controls.positions as FormArray).at(index).get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRate || 0)).toFixed(2);
      this.setValue('ust', ust, index);
      this.setValue('betrag', netto + ust, index);
    }
  }
}
