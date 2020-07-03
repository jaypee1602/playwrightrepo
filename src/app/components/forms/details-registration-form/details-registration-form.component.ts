import {Component, EventEmitter, Input, OnInit, Output, ElementRef, OnDestroy} from '@angular/core';
import {FormArray, FormGroup} from '@angular/forms';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {Subscription} from 'rxjs';
import {Account, CostCenter} from '@app/core/models';
import {DATE_FORMATS} from '@app/constants';
import {FormService} from '@app/core/services';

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

  _defaultCost1: CostCenter;
  _defaultCost2: CostCenter;

  _accounts: Account[] = [];

  currencyList = [
    { id: 1, name: 'EUR'}
  ];

  _formGroup: FormGroup;

  private subscription: Subscription = new Subscription();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      this.disableFirstPositionUstAmount();

      const accountingSubscription = this.formAccounting.valueChanges
        .subscribe(value => {
          const {serviceDateStart, serviceDateEnd} = value;
          const {year, month} = value && value.preliminaryVatReturnDate;
          if (year) {
            this.prefillValue('preliminaryVatReturnDate', year, 'year');
          }
          if (month) {
            this.prefillValue('preliminaryVatReturnDate', month, 'month');
          }
          if (serviceDateStart) {
            this.prefillValue('serviceDateStart', serviceDateStart);
          }
          if (serviceDateEnd) {
            this.prefillValue('serviceDateEnd', serviceDateEnd);
          }
        });

      const positionsSubscription = this.formPositions.valueChanges
        .subscribe(() => {
          this.summ = this.formPositions.getRawValue().reduce((initSumm, {netto, ust}) => {
            const summ = {
              netto: initSumm.netto + netto,
              ust: initSumm.ust + ust
            };
            this.onChangeNetto.emit(summ.netto);
            return summ;
          }, {netto: 0, ust: 0});
        });
      this.subscription.add(accountingSubscription).add(positionsSubscription);
    }
    this.clearDates();
  }

  @Input() costCenters1: CostCenter[] = [];
  @Input() costCenters2: CostCenter[] = [];

  @Input() set defaultCost1(cost: CostCenter) {
    this._defaultCost1 = cost;
    if (this._defaultCost1 && this.costCenters1.length) {
      // setTimeout to get rid of "expression has changed" error
      setTimeout(() => {
        this.prefillValue('costCenter1Id', this._defaultCost1.id);
      }, );
    }
  }

  @Input() set defaultCost2(cost: CostCenter) {
    this._defaultCost2 = cost;
    if (this._defaultCost2 && this.costCenters2.length) {
      // setTimeout to get rid of "expression has changed" error
      setTimeout(() => {
        this.prefillValue('costCenter2Id', this._defaultCost2.id);
      }, );
    }
  }

  @Input() set accounts(accounts: Account[]) {
    if (accounts) {
      this._accounts = accounts;
    }
  }

  @Input() taxAccounts: Account[];
  @Input() isLoading: boolean;
  @Input() disabled: boolean;
  @Input() positionsOnly = false;

  @Output() onDeleteJournalEntry = new EventEmitter<number>();
  @Output() onChangeNetto = new EventEmitter<number>();
  @Output() onFocusOut = new EventEmitter();

  constructor(
    private el: ElementRef,
    private formService: FormService
  ) {
  }

  ngOnInit() {
  }

  get formAccounting() {
    return this._formGroup.get('accounting') as FormGroup;
  }

  get formPositions() {
    return this._formGroup.get('positions') as FormArray;
  }

  setValue(key, value, index) {
    this.formPositions.at(index).patchValue({[key]: value});
  }

  removePosition(position, index) {
    if (position.controls.id && position.controls.id.value) {
      this.onDeleteJournalEntry.emit(position.controls.id.value);
    } else {
      this.formPositions.removeAt(index);
    }
  }

  get position() {
    return this.formService.getPaymentPosition();
  }

  // TODO: refactor disabling for ust amount for first position
  disableFirstPositionUstAmount() {
    const firstPosition = this.formPositions.at(0);
    const taxRateValue = firstPosition && firstPosition.get('taxBookingAccountId').value;
    if (this.formPositions.length === 1 && !taxRateValue) {
      // setTimeout is used, because the validation of reactive forms occurs synchronously
      setTimeout(() => this.formPositions.at(0).get('ust').disable(), 100);
    }
  }

  addPosition() {
    const costCenter1Id = this._defaultCost1 && this._defaultCost1.id;
    const costCenter2Id = this._defaultCost2 && this._defaultCost2.id;
    this.formPositions.push(this.position);
    const index = this.formPositions.length - 1;
    this.formPositions.at(index).patchValue({...this.formAccounting.value, costCenter1Id, costCenter2Id});
    // add focus to the last 'accounts' input
    setTimeout(() => {
      this.el.nativeElement.querySelector('.position-row:last-child .accounts-input').focus();
    });
  }

  changeUst(value, index) {
    const netto = this.formPositions.at(index).get('netto').value;
    const betrag = +(+value + (netto || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  changeNetto(netto, index) {
    const taxAccountId = this.formPositions.at(index).get('taxBookingAccountId').value;
    const account = taxAccountId && this.taxAccounts && this.taxAccounts.find(taxAccount => taxAccount.id === taxAccountId);
    const taxRateValue = account && account.value;
    let ust;
    if (account && account.accountNumber !== 1400) {
      ust = +(netto * taxRateValue).toFixed(2);
      this.setValue('ust', ust, index);
    } else {
      ust = this.formPositions.at(index).get('ust').value;
    }
    const betrag = +((+netto || 0) + (ust || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  changeTaxRate(taxAccountId, index) {
    const account = taxAccountId && this.taxAccounts && this.taxAccounts.find(taxAccount => taxAccount.id === taxAccountId);
    const taxRateValue = account && account.value;
    const netto = this.formPositions.at(index).get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRateValue || 0)).toFixed(2);
      this.setValue('ust', ust, index);
      const betrag = +(netto + ust).toFixed(2);
      this.setValue('betrag', betrag, index);
    }
    this.handleUstState(account, index);
  }

  changeDocumentDate(value) {
    if (!this.minDate && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.formAccounting.controls.serviceDateStart.patchValue(value);
    }
  }

  prefillValue(name, value, subName?) {
    this.formPositions.controls.forEach((item, index) => {
      const positionItem = subName ? this.formPositions.at(index).get([name]).get([subName]) : this.formPositions.at(index).get([name]);
      if (!positionItem.value) {
        positionItem.patchValue(value);
      }
    });
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }

  handleUstState(account, index) {
    const ustControl = this.formPositions.at(index).get('ust');
    if (account && account.accountNumber) {
      ustControl.enable();
    } else {
      ustControl.disable();
      this.setValue('ust', null, index);
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
