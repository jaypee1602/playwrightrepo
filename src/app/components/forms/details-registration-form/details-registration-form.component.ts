import {Component, EventEmitter, Input, OnInit, Output, ElementRef, OnDestroy} from '@angular/core';
import {FormArray, FormGroup} from '@angular/forms';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {Subscription} from 'rxjs';
import {Account, CostCenter} from '@app/core/models';
import {DATE_FORMATS} from '@app/constants';
import {FormService} from '@app/core/services';
import {TAX_LIST} from '@app/constants';

@Component({
  selector: 'do-details-registration-form',
  templateUrl: './details-registration-form.component.html',
  styleUrls: ['./details-registration-form.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class DetailsRegistrationFormComponent implements OnInit, OnDestroy {

  minDate: Date;
  maxDate: Date;

  summ = {
    netto: 0,
    ust: 0
  };

  taxList = TAX_LIST;

  kontoList: Account[] = [];

  currencyList = [
    { id: 1, name: 'EUR'}
  ];

  _formGroup: FormGroup;

  private subscription: Subscription = new Subscription();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      const positionsSubscription = this._formGroup.get('positions').valueChanges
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
      this.subscription.add(positionsSubscription);
    }
    this.clearDates();
  }

  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];

  @Input() set defaultCost1(cost: CostCenter) {
    if (this.costCenters1 && this.costCenters1.length) {
      this.setDefaultCost(cost, 'costCenter1Id');
    }
  }

  @Input() set defaultCost2(cost: CostCenter) {
    if (this.costCenters2 && this.costCenters2.length) {
      this.setDefaultCost(cost, 'costCenter2Id');
    }
  }

  @Input() set accounts(list: Account[]) {
    if (list) {
      this.kontoList = list;
    }
  }

  @Input() isLoading: boolean;
  @Input() disabled: boolean;
  @Input() positionsOnly = false;

  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onChangeNetto = new EventEmitter<number>();
  @Output() onFocusOut = new EventEmitter();
  @Output() onChangeCost1 = new EventEmitter<any>();
  @Output() onChangeCost2 = new EventEmitter<any>();

  setDefaultCost(cost, name) {
    const position = (this._formGroup.get('positions') as FormArray);
    if (position.length === 1) {
      const alreadyCreatedJournalEntry = position.at(0).get('id').value && position.at(0).get(name).value;
      if (cost && !alreadyCreatedJournalEntry) {
        this.setValue(name, cost.id, 0);
      }
    }
  }

  constructor(
    private el: ElementRef,
    private formService: FormService
  ) {
  }

  ngOnInit() {
  }

  setValue(key, value, index) {
    (this._formGroup.controls.positions as FormArray).at(index).patchValue({[key]: value});
  }

  resetValue(key, index) {
    (this._formGroup.controls.positions as FormArray).at(index).get(key).reset();
  }

  removePosition(position, index) {
    if (position.controls.id && position.controls.id.value) {
      this.onDeleteJournalEntry.emit(position.controls.id.value);
    } else {
      (this._formGroup.get('positions') as FormArray).removeAt(index);
    }
  }

  get position() {
    return this.formService.getPaymentPosition();
  }

  addPosition(): void {
    (this._formGroup.get('positions') as FormArray).push(this.position);
    // add focus to the last 'accounts' input
    setTimeout(() => {
      this.el.nativeElement.querySelector('.position-row:last-child .accounts-input').focus();
    });
  }

  changeUst(value, index) {
    const netto = (this._formGroup.controls.positions as FormArray).at(index).get('netto').value;
    const betrag = +(+value + (netto || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  changeNetto(netto, index) {
    const tax = (this._formGroup.controls.positions as FormArray).at(index).get('taxRate').value;
    const taxRate = tax && this.taxList.find(rate => rate.account === tax.account);
    let ust;
    if (taxRate && taxRate.value) {
      ust = +(netto * taxRate.value).toFixed(2);
      this.setValue('ust', ust, index);
    }
    const betrag = +((+netto || 0) + (ust || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  changeTaxRate(tax, index) {
    const taxRate = tax && this.taxList.find(rate => rate.account === tax);
    const taxRateValue = taxRate && taxRate.value;
    this.setValue('taxRate', {name: taxRate && taxRate.name}, index);
    const netto = (this._formGroup.controls.positions as FormArray).at(index).get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRateValue || 0)).toFixed(2);
      this.setValue('ust', ust, index);
      const betrag = +(netto + ust).toFixed(2);
      this.setValue('betrag', betrag, index);
    }
    const ustControl = (this._formGroup.controls.positions as FormArray).at(index).get('ust');
    if (tax === 1400 || tax) {
      ustControl.enable();
    } else {
      ustControl.disable();
      this.setValue('ust', null, index);
    }
  }

  changeBookingDate(value) {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this._formGroup.controls.serviceDateStart.patchValue(value);
    }
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
