import { distinctUntilChanged } from 'rxjs/operators';
import { Component, EventEmitter, Input, Output, ElementRef } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { Account, CostCenter, JournalEntryAccounting } from '@app/core/models';
import { DATE_FORMATS } from '@app/constants';
import { FormService, RefObjectService, AccountService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { JournalEntrySourceType } from '../../../core/models/journalEntry.model';

@UntilDestroy()
@Component({
  selector: 'do-details-registration-form',
  templateUrl: './details-registration-form.component.html',
  styleUrls: ['./details-registration-form.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class DetailsRegistrationFormComponent {
  isDisabled = false;

  summ = {
    netto: 0,
    ust: 0,
  };

  _defaultCost1: CostCenter;

  _defaultCost2: CostCenter;

  _accounts: Account[] = [];

  currencyList = [{ id: 1, name: 'EUR' }];

  _formGroup: FormGroup;

  _accountingData: JournalEntryAccounting = null;

  private _selectedRefObjectId: number = null;

  taxQuoteApplicabilityArray: boolean[] = [];

  taxQuotePercentageArray: number[] = [];

  refObjectType: string;

  isRefObjectTypePerson: boolean;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;

      this.disableFirstPositionUstAmount();

      this.formPositions.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
        this.summ = this.formPositions.getRawValue().reduce(
          (initSumm, { netto, ust }) => {
            const summ = {
              netto: initSumm.netto + netto,
              ust: initSumm.ust + ust,
            };
            this.totalAmountChange.emit(summ.netto + summ.ust);
            return summ;
          },
          { netto: 0, ust: 0 },
        );
      });
      const positionsArray = this.formPositions.getRawValue();
      positionsArray.forEach((item, i) => {
        this.addPositionValidationHandlers(this.formPositions.at(i));
        this.addPositionTaxQuotaHandlers(this.formPositions.at(i), i);
      });
    }
  }

  @Input() costCenters1: CostCenter[] = [];

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() isApplicableForReverseCharge = false;

  @Input() costCenters2: CostCenter[] = [];

  @Input() set selectedRefObjectId(selectedRefObjectId) {
    this._selectedRefObjectId = selectedRefObjectId;
    this.refObjectType = this.refObjectService.getRefObjectType(selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(selectedRefObjectId);
  }

  @Input() set defaultCost1(cost: CostCenter) {
    this._defaultCost1 = cost;
    if (this._defaultCost1 && this.costCenters1.length) {
      // setTimeout to get rid of "expression has changed" error
      setTimeout(() => {
        this.prefillValue('costCenter1Id', this._defaultCost1.id);
      });
    }
  }

  @Input() set defaultCost2(cost: CostCenter) {
    this._defaultCost2 = cost;
    if (this._defaultCost2 && this.costCenters2.length) {
      // setTimeout to get rid of "expression has changed" error
      setTimeout(() => {
        this.prefillValue('costCenter2Id', this._defaultCost2.id);
      });
    }
  }

  @Input() set accounts(accounts: Account[]) {
    if (accounts) {
      this._accounts = accounts;
    }
  }

  @Input() set accountingData(accounting: JournalEntryAccounting) {
    if (!accounting) {
      return;
    }

    this._accountingData = { ...accounting };

    const { serviceDateStart, serviceDateEnd } = accounting;
    const { year, month } = accounting?.preliminaryVatReturnDate;
    if (year) {
      this.prefillValue('preliminaryVatReturnDate', year, 'year', true);
      this.updateTaxQuoteDataForAllPositions();
    }
    if (month) {
      this.prefillValue('preliminaryVatReturnDate', month, 'month', true);
      this.updateTaxQuoteDataForAllPositions();
    }
    if (serviceDateStart) {
      this.prefillValue('serviceDateStart', serviceDateStart, '', true);
    }
    if (serviceDateEnd) {
      this.prefillValue('serviceDateEnd', serviceDateEnd, '', true);
    }
  }

  @Input() isLoading: boolean;

  @Input() sourceType: JournalEntrySourceType;

  @Input() singleLine: boolean;

  @Input() set disabled(disabled: boolean) {
    this.isDisabled = disabled;
    if (this._formGroup) {
      if (disabled) {
        this._formGroup.disable();
      } else {
        this._formGroup.enable();
      }
    }
  }

  @Output() deleteJournalEntry = new EventEmitter<number>();

  @Output() totalAmountChange = new EventEmitter<number>();

  @Output() focusOut = new EventEmitter();

  constructor(
    private el: ElementRef,
    private formService: FormService,
    private refObjectService: RefObjectService,
    private accountService: AccountService,
  ) {}

  get formPositions() {
    return this._formGroup.get('positions') as FormArray;
  }

  private checkTaxQuoteApplicabilityForPosition(preliminaryVatReturnDate) {
    const base = {
      isTaxQuotaAvailable: null,
      taxQuotaPercentage: null,
    };
    if (this.isRefObjectTypePerson) {
      return base;
    }
    base.taxQuotaPercentage = this.formService.getCurrentTaxQuoteByPreliminaryObject(
      this._selectedRefObjectId,
      preliminaryVatReturnDate,
    );
    base.isTaxQuotaAvailable = base.taxQuotaPercentage !== null;
    return base;
  }

  setValue(key, value, index) {
    this.formPositions.at(index).patchValue({ [key]: value });
  }

  removePosition(position, index) {
    if (position.controls.id && position.controls.id.value) {
      this.deleteJournalEntry.emit(position.controls.id.value);
    } else {
      this.formPositions.removeAt(index);
    }
    this.taxQuoteApplicabilityArray = this.taxQuoteApplicabilityArray.filter((item, i) => i !== index);
    this.taxQuotePercentageArray = this.taxQuotePercentageArray.filter((item, i) => i !== index);
  }

  get position() {
    const position = this.formService.getPaymentPosition(this.sourceType);
    this.addPositionValidationHandlers(position);
    this.addPositionTaxQuotaHandlers(position, this.formPositions.getRawValue().length);

    return position;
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
    this.formPositions.at(index).patchValue({ ...this._accountingData, costCenter1Id, costCenter2Id });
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

  addPositionValidationHandlers(formGroup) {
    // notifying conditional validator that the dependent field was changed
    formGroup
      .get('konto')
      .valueChanges.pipe(untilDestroyed(this), distinctUntilChanged())
      .subscribe(() => {
        formGroup.get('gegenKonto').updateValueAndValidity();
      });
    formGroup
      .get('gegenKonto')
      .valueChanges.pipe(untilDestroyed(this), distinctUntilChanged())
      .subscribe(() => {
        formGroup.get('konto').updateValueAndValidity();
      });
  }

  addPositionTaxQuotaHandlers(formGroup, i: number) {
    formGroup
      .get('preliminaryVatReturnDate')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.handleVatReturnDateChange(value, i);
      });
  }

  handleVatReturnDateChange(value, i: number) {
    const patchObj = this.checkTaxQuoteApplicabilityForPosition(value);
    this.taxQuoteApplicabilityArray[i] = patchObj.isTaxQuotaAvailable;
    this.taxQuotePercentageArray[i] = patchObj.taxQuotaPercentage;
  }

  private updateTaxQuoteDataForAllPositions() {
    this.formPositions.controls.forEach((item, index) => {
      this.handleVatReturnDateChange(
        this.formPositions.at(index).get(['preliminaryVatReturnDate']).value,
        index,
      );
    });
  }

  changeNetto(netto, index) {
    const taxAccountId = this.formPositions.at(index).get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    const taxRateValue = account?.value;
    let ust;

    if (account && account.id !== 1400) {
      ust = +(netto * taxRateValue).toFixed(2);
      this.setValue('ust', ust, index);
    } else {
      ust = this.formPositions.at(index).get('ust').value;
    }
    const betrag = +((+netto || 0) + (ust || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  changeTaxRate(taxAccountId, index) {
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    const taxRateValue = account?.value;
    const netto = this.formPositions.at(index).get('netto').value;
    if (netto) {
      const ust = +(netto * (taxRateValue || 0)).toFixed(2);
      this.setValue('ust', ust, index);
      const betrag = +(netto + ust).toFixed(2);
      this.setValue('betrag', betrag, index);
    }
    this.handleUstState(account, index);
  }

  prefillValue(name, value, subName?, force = false) {
    this.formPositions.controls.forEach((item, index) => {
      const positionItem = subName
        ? this.formPositions.at(index).get([name]).get([subName])
        : this.formPositions.at(index).get([name]);
      if (!positionItem.value || force) {
        positionItem.patchValue(value);
      }
    });
  }

  handleUstState(account, index) {
    const ustControl = this.formPositions.at(index).get('ust');
    if (account) {
      ustControl.enable();
    } else {
      ustControl.disable();
      this.setValue('ust', null, index);
    }
  }
}
