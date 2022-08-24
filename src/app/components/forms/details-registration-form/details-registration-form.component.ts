import { distinctUntilChanged } from 'rxjs/operators';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormArray, FormGroup, AbstractControl, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import {
  Account,
  CostCenter,
  JournalEntryAccounting,
  JournalEntrySourceType,
  TaxAccountGroup,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/core/models';
import { DATE_FORMATS } from '@app/constants';
import { FormService, RefObjectService, AccountService } from '@app/core/services';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BookingCalculationService } from '@app/core/services/booking-calculation.service';
import { TranslateService } from '@ngx-translate/core';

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

  _defaultCost1Id: number;

  _defaultCost2Id: number;

  _formGroup: FormGroup;

  _accountingData: JournalEntryAccounting = null;

  private _selectedRefObjectId: number = null;

  taxQuotaApplicabilityArray: boolean[] = [];

  taxQuotaPercentageArray: number[] = [];

  nettAmountTyped: number[] = [];

  selectedQuoteOption: number | string[] = [];

  isReverseChargeValuesArray: boolean[] = [];

  refObjectType: string;

  isRefObjectTypePerson: boolean;

  isReverseChargeTaxGroupType: boolean;

  taxAccountGroupType = TaxAccountGroupType;

  taxGroupType: TaxAccountGroupType;

  prevTaxGroupType: TaxAccountGroupType;

  isIncomingInvoice: boolean;

  isTaxTooltip = false;

  quotaPerYearList = [
    {
      name: '0%',
      value: 0,
    },
    {
      name: '100%',
      value: 100,
    },
    {
      name: this.translateService.instant('labels.custom'),
      value: 'custom',
    },
  ];

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
      this.formPositions.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
        this.summ = this.formPositions.getRawValue().reduce(
          (initSum, { netto, ust }) => {
            const sum = {
              netto: initSum.netto + netto,
              ust: initSum.ust + ust,
            };
            this.totalAmountChange.emit(sum.netto + sum.ust);
            return sum;
          },
          { netto: 0, ust: 0 },
        );
        this.formPositions.getRawValue().forEach(({ taxBookingAccountId }, i) => {
          this.handleTaxChange(taxBookingAccountId, i);
        });
      });
      const positionsArray = this.formPositions.getRawValue();
      positionsArray.forEach((item, i) => {
        const account = this.accountService.getTaxAccountGroupById(item.taxBookingAccountId);
        if (account) {
          this.formPositions.at(i).get('internalTaxId').setValue(account.internalId);
        }
        this.nettAmountTyped[i] = item.netto;
        this.addPositionValidationHandlers(this.formPositions.at(i));
        this.addPositionTaxQuotaHandlers(this.formPositions.at(i), i);
      });
    }
  }

  @Input() public costCenters1: CostCenter[] = [];

  @Input() public accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() public isApplicableForReverseCharge = false;

  @Input() public costCenters2: CostCenter[] = [];

  @Input() public isRegularPaymentInstanceApproved: boolean;

  @Input() public accounts: Account[];

  @Input() set selectedRefObjectId(selectedRefObjectId: number) {
    this._selectedRefObjectId = selectedRefObjectId;
    this.refObjectType = this.refObjectService.getRefObjectType(selectedRefObjectId);
    this.isRefObjectTypePerson = this.refObjectService.isRefObjectTypePerson(selectedRefObjectId);
  }

  @Input() set defaultCost1Id(defaultCost1Id: number) {
    this._defaultCost1Id = defaultCost1Id;
    if (defaultCost1Id && this.costCenters1.length) {
      this.prefillValue('costCenter1Id', defaultCost1Id);
    }
  }

  @Input() set defaultCost2Id(defaultCost2Id: number) {
    this._defaultCost2Id = defaultCost2Id;
    if (defaultCost2Id && this.costCenters2.length) {
      this.prefillValue('costCenter2Id', defaultCost2Id);
    }
  }

  @Input() set accountingData(accounting: JournalEntryAccounting) {
    if (!accounting) {
      return;
    }

    this._accountingData = { ...accounting };

    const { serviceDateStart, serviceDateEnd } = accounting;
    const { year, month } = accounting?.preliminaryVatReturnDate || { year: null, month: null };
    if (year) {
      this.prefillValue('preliminaryVatReturnDate', year, 'year', true);
      this.updateVatReturnDateForAllPositions();
    }
    if (month) {
      this.prefillValue('preliminaryVatReturnDate', month, 'month', true);
      this.updateVatReturnDateForAllPositions();
    }
    if (serviceDateStart) {
      this.prefillValue('serviceDateStart', serviceDateStart, '', true);
    }
    if (serviceDateEnd) {
      this.prefillValue('serviceDateEnd', serviceDateEnd, '', true);
    }
  }

  @Input() public isLoading: boolean;

  @Input() public sourceType: JournalEntrySourceType;

  @Input() public noSummary: boolean;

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

  @Input() set selectedCategoryName(selectedCategoryName: string) {
    this.isIncomingInvoice = this.accountService.isIncomingInvoice(selectedCategoryName);
  }

  @Output() public deleteJournalEntry = new EventEmitter<number>();

  @Output() public totalAmountChange = new EventEmitter<number>();

  @Output() public isReverseChargeTaxGroupTypeSelected = new EventEmitter<boolean>();

  @Output() public focusOut = new EventEmitter<void>();

  @Output() public savePaymentInstances = new EventEmitter<void>();

  constructor(
    private formService: FormService,
    private refObjectService: RefObjectService,
    private accountService: AccountService,
    private bookingCalculationService: BookingCalculationService,
    private translateService: TranslateService,
  ) {}

  get formPositions(): FormArray {
    return this._formGroup.get('positions') as FormArray;
  }

  public setValue(key: string, value: unknown, index: number): void {
    this.formPositions.at(index).patchValue({ [key]: value });
  }

  public removePosition(position: FormGroup, index: number): void {
    if (position.controls.id && position.controls.id.value) {
      this.deleteJournalEntry.emit(position.controls.id.value);
    } else {
      this.formPositions.removeAt(index);
    }
    this.taxQuotaApplicabilityArray = this.taxQuotaApplicabilityArray.filter((item, i) => i !== index);
    this.taxQuotaPercentageArray = this.taxQuotaPercentageArray.filter((item, i) => i !== index);
  }

  get position(): FormGroup {
    const position = this.formService.getPaymentPosition(this.sourceType);
    this.addPositionValidationHandlers(position);
    this.addPositionTaxQuotaHandlers(position, this.formPositions.getRawValue().length);

    return position;
  }

  public addPosition(): void {
    const costCenter1Id = this._defaultCost1Id;
    const costCenter2Id = this._defaultCost2Id;
    this.formPositions.push(this.position);
    const index = this.formPositions.length - 1;
    this.addPositionRecurringHandlers(this.formPositions.at(index));
    this.formPositions.at(index).patchValue({ ...this._accountingData, costCenter1Id, costCenter2Id });
    this.createOnlyScheduledPaymentInstancesIfRegularApproved(index);
  }

  public changeUst(value: number, index: number): void {
    const netto = this.formPositions.at(index).get('netto').value;
    const betrag = +(+value + (netto || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  public addPositionValidationHandlers(formGroup: AbstractControl): void {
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

  public addPositionTaxQuotaHandlers(formGroup: AbstractControl, i: number): void {
    formGroup
      .get('preliminaryVatReturnDate')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.handleVatReturnDateChange(value, i);
      });
  }

  public addPositionRecurringHandlers(formGroup: AbstractControl): void {
    formGroup
      .get('isRecurring')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((isRecurring) => {
        if (isRecurring) {
          this.validateRecurringForm(formGroup, true);
        } else {
          this.validateRecurringForm(formGroup, false);
        }
      });
  }

  public handleVatReturnDateChange(value: { year: string; month: string }, i: number, manual = false): void {
    const patchObj = this.checkTaxQuotaApplicabilityForPosition(value);
    this.taxQuotaApplicabilityArray[i] = patchObj.isTaxQuotaAvailable;
    this.taxQuotaPercentageArray[i] = patchObj.taxQuotaPercentage;
    if (manual) {
      this.calculateTaxQuota(this.getQuotePercent(i), i);
    }
  }

  private resetQuoteForm(index: number) {
    this.formPositions
      .at(index)
      .get('netto')
      .setValue(+this.nettAmountTyped[index]);
    this.changeTaxRate(this.formPositions.at(index).get('taxBookingAccountId').value, index);
  }

  public handleTaxChange(value: string | number, i: number): void {
    this.isReverseChargeValuesArray[i] = this.accountService.isIdOfReverseChargeTaxAccountGroup(value);
    if (i === 0 && value) {
      this.taxGroupType = this.isReverseChargeValuesArray[i]
        ? TaxAccountGroupType.REVERSE_CHARGE
        : TaxAccountGroupType.STANDARD;
      this.isReverseChargeTaxGroupType = this.taxGroupType === TaxAccountGroupType.REVERSE_CHARGE;
      this.isReverseChargeTaxGroupTypeSelected.emit(this.isReverseChargeTaxGroupType);
    }
  }

  public changeNetto(netto: number, index: number): void {
    const { value, account } = this.getTaxRate(index);
    let ust;
    if (account && account.id !== TaxAccountType.custom) {
      ust = this.bookingCalculationService.calculateUst(netto, value);
      this.setValue('ust', ust, index);
    } else {
      ust = this.formPositions.at(index).get('ust').value;
    }
    const betrag = +((+netto || 0) + (ust || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  public changeBetrag(betrag: number, index: number): void {
    const taxRateValue = this.getTaxRate(index)?.value;
    const netto = +(betrag / (1 + taxRateValue)).toFixed(2);
    this.changeNetto(netto, index);
  }

  public changeTaxRate(id: string | number, index: number): void {
    const { value, account, taxAccountId } = this.getTaxRate(index, id);
    const internalId = account ? account.internalId : 'I_0';
    this.formPositions.at(index).get('internalTaxId').setValue(internalId);
    const netto = +this.nettAmountTyped[index];
    if (netto) {
      const ust = this.bookingCalculationService.calculateUst(netto, value);
      this.setValue('ust', ust, index);
      const betrag = +(netto + ust).toFixed(2);
      this.setValue('betrag', betrag, index);
    }
    this.handleTaxGroupType(taxAccountId, index);
  }

  public handleTaxGroupType(value: string | number, i: number): void {
    if (i === 0 && value) {
      const currTaxGroupType = this.accountService.isIdOfReverseChargeTaxAccountGroup(value)
        ? TaxAccountGroupType.REVERSE_CHARGE
        : TaxAccountGroupType.STANDARD;
      if (currTaxGroupType !== this.prevTaxGroupType) {
        this.formPositions.controls.forEach((item, index) => {
          this.setFieldsAfterTaxTypeChange(index);
        });
      }
      this.prevTaxGroupType = currTaxGroupType;
    }
  }

  public setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      this.setValue('taxBookingAccountId', null, index);
      const netto = this.formPositions.at(index).get('netto').value;
      if (netto) {
        const betrag = +netto.toFixed(2);
        this.setValue('betrag', betrag, index);
      } else {
        this.setValue('betrag', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  public prefillValue(name: string, value: string | number, subName?: string, force = false): void {
    this.formPositions.controls.forEach((item, index) => {
      const positionItem = subName
        ? this.formPositions.at(index).get([name]).get([subName])
        : this.formPositions.at(index).get([name]);
      if (!positionItem.value || force) {
        positionItem.patchValue(value);
      }
    });
  }

  public getQuotePercent(i: number) {
    if (this.selectedQuoteOption[i] === 'custom') {
      return this.taxQuotaPercentageArray[i];
    }
    return this.selectedQuoteOption[i];
  }

  public onChangeQuoteAmount(optionTaxQuote: number | string, index: number) {
    this.selectedQuoteOption[index] = optionTaxQuote;
    this.formPositions.at(index).get('shouldApplyTaxQuota').setValue(true);
    switch (optionTaxQuote) {
      case 'custom': {
        this.calculateTaxQuota(this.taxQuotaPercentageArray[index], index);
        break;
      }
      case null: {
        this.resetQuoteForm(index);
        break;
      }
      default: {
        this.calculateTaxQuota(Number(optionTaxQuote), index);
        break;
      }
    }
  }

  public calculateTaxQuota(taxQuotaPercentage: number, index: number): void {
    this.resetQuoteForm(index);
    this.formPositions.at(index).get('taxBookingAccountId').enable();
    if (taxQuotaPercentage === null || taxQuotaPercentage === undefined) {
      return;
    }
    const taxDeductionQuota = taxQuotaPercentage / 100;
    if (taxDeductionQuota === 0) {
      this.clearTaxWhenQuotaIsZero(index);
    }
    this.handleFieldsWhenQuotaIsChecked(taxDeductionQuota, index);
  }

  public clearTaxWhenQuotaIsZero(index: number): void {
    this.setValue('taxBookingAccountId', 0, index);
    this.changeTaxRate(0, index);
    this.formPositions.at(index).get('taxBookingAccountId').disable();
  }

  public handleFieldsWhenQuotaIsChecked(taxDeductionQuota: number, index: number): void {
    const taxRate = this.getTaxRate(index)?.value;
    if (taxRate && !this.isReverseChargeValuesArray[index]) {
      const netto = +this.nettAmountTyped[index];
      if (netto) {
        const ust = this.bookingCalculationService.calculateUst(netto, taxRate);
        const ustWithQuota = +(taxDeductionQuota * ust).toFixed(2);
        const ustDiff = +(ust - ustWithQuota).toFixed(2);

        this.setValue('ust', ustWithQuota, index);
        this.setValue('netto', +(netto + ustDiff).toFixed(2), index);
      }
    }
  }

  public onSavePaymentInstances(): void {
    this.savePaymentInstances.emit();
    this._formGroup.markAsUntouched();
  }

  private createOnlyScheduledPaymentInstancesIfRegularApproved(index: number): void {
    if (this.isRegularPaymentInstanceApproved) {
      this.setValue('isRecurring', true, index);
    }
  }

  private checkTaxQuotaApplicabilityForPosition(preliminaryVatReturnDate): {
    isTaxQuotaAvailable: boolean;
    taxQuotaPercentage: number;
  } {
    const base = {
      isTaxQuotaAvailable: null,
      taxQuotaPercentage: null,
    };
    if (this.isRefObjectTypePerson) {
      return base;
    }
    base.taxQuotaPercentage = this.formService.getCurrentTaxQuotaByPreliminaryObject(
      this._selectedRefObjectId,
      preliminaryVatReturnDate,
    );
    base.isTaxQuotaAvailable = base.taxQuotaPercentage !== null;
    return base;
  }

  private getTaxRate(
    index: number,
    id?: string | number,
  ): { value: number; account: TaxAccountGroup; taxAccountId: number } {
    const taxAccountId = id || this.formPositions.at(index)?.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  private updateVatReturnDateForAllPositions(): void {
    this.formPositions.controls.forEach((item, index) => {
      this.handleVatReturnDateChange(
        this.formPositions.at(index).get(['preliminaryVatReturnDate']).value,
        index,
      );
    });
  }

  private validateRecurringForm(formGroup: AbstractControl, setValidators: boolean) {
    const recurringInputs = [
      'period',
      'recurrences',
      'executionDate',
      'scheduledServiceDateStart',
      'scheduledServiceDateEnd',
    ];
    recurringInputs.forEach((input) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      setValidators
        ? formGroup.get(input).setValidators([Validators.required])
        : formGroup.get(input).clearValidators();
      formGroup.get(input).updateValueAndValidity();
    });
  }
}
