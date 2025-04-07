import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { AbstractControl, FormArray, FormGroup, Validators } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS, PaymentStatus, REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';
import {
  Account,
  CostCenter,
  JournalEntryAccounting,
  JournalEntrySourceType,
  Partner,
  ScheduledPayment,
  TaxAccountGroup,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/shared/models';
import { AccountService, FormService, RefObjectService, UtilsService } from '@app/shared/services/local';
import { AccountsSelectComponent } from '@app/shared/components/accounts-select/accounts-select.component';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import currency from 'currency.js';
import { distinctUntilChanged } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';
import { PositionService } from '@app/shared/services/local/position.service';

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
export class DetailsRegistrationFormComponent implements OnInit, OnChanges {
  isDisabled = false;

  taxAccountGroupType = TaxAccountGroupType;

  taxAccountType = TaxAccountType;

  summ = {
    netto: 0,
    ust: 0,
  };

  _defaultCost1Id: number;

  _defaultCost2Id: number;

  private _selectedRefObjectId: number = null;

  taxQuotaApplicabilityArray: boolean[] = [];

  taxQuotaPercentageArray: number[] = [];

  isReverseChargeValuesArray: boolean[] = [];

  refObjectType: string;

  isRefObjectTypePerson: boolean;

  isReverseChargeTaxGroupType: boolean;

  isIncomingInvoice: boolean;

  isTaxTooltip = false;

  quotaPerYearList = [
    {
      name: '0%',
      value: 'VAT_0',
    },
    {
      name: '100%',
      value: 'VAT_100',
    },
    {
      name: this.translateService.instant('labels.custom'),
      value: 'QUOTA',
    },
  ];

  public scheduledPaymentsGrossAmount = 0;

  public scheduledPaymentsNetAmount = 0;

  public scheduledPaymentsTaxAmount = 0;

  public readonly paymentStatusTypes = PaymentStatus;

  private taxTypeSubject: BehaviorSubject<{ taxRate: string; vatType: string }[]> = new BehaviorSubject<
    { taxRate: string; vatType: string }[]
  >([]);

  private canUseVATSubject: BehaviorSubject<boolean[]> = new BehaviorSubject<boolean[]>([]);

  public taxTypes$: Observable<{ taxRate: string; vatType: string }[]> = this.taxTypeSubject.asObservable();

  public canUseVAT$: Observable<boolean[]> = this.canUseVATSubject.asObservable();

  private noneTaxAccountType: TaxAccountType;

  private _infoUnitCategory: string;

  @ViewChild(AccountsSelectComponent) public accountsSelectComponent: AccountsSelectComponent;

  @Input() set infoUnitCategory(infoUnitCategory: string) {
    this._infoUnitCategory = infoUnitCategory;
    this.noneTaxAccountType =
      this._infoUnitCategory === TaxAccountGroupType.INCOMING ||
      this._infoUnitCategory === TaxAccountGroupType.ALL ||
      this.isIncomingInvoice
        ? TaxAccountType.I_NONE
        : TaxAccountType.O_NONE;
  }

  @Input() public isScheduledPaymentInstance: boolean;

  @Input() public formGroup: FormGroup;

  @Input() public costCenters1: CostCenter[] = [];

  @Input() public accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() public selectedPartner: Partner;

  @Input() public isApplicableForReverseCharge = false;

  @Input() public costCenters2: CostCenter[] = [];

  @Input() public isRegularPaymentInstanceApproved: boolean;

  @Input() public accounts: Account[];

  @Input() public isPrefilled = false;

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

  @Input() public financialAssetId: number;

  @Input() public accountingData: JournalEntryAccounting;

  @Input() public isLoading: boolean;

  @Input() public sourceType: JournalEntrySourceType;

  @Input() public noSummary: boolean;

  @Input() set disabled(disabled: boolean) {
    this.isDisabled = disabled;
    if (this.formGroup) {
      if (disabled) {
        this.formGroup.disable();
      } else {
        this.formGroup.enable();
      }
    }
  }

  @Input() set selectedCategoryName(selectedCategoryName: string) {
    this.isIncomingInvoice = this.accountService.isIncomingInvoiceOrCostContract(selectedCategoryName);
  }

  hasScheduledJournalEntries = false;

  accountWasClicked = false;

  @Input() set scheduledJournalEntries(scheduledPayments: ScheduledPayment[]) {
    this.scheduledPaymentsGrossAmount = 0;
    this.scheduledPaymentsNetAmount = 0;
    this.scheduledPaymentsTaxAmount = 0;

    if (scheduledPayments.length) {
      this.hasScheduledJournalEntries = true;
    }

    scheduledPayments?.forEach((schedulePayemnt) => {
      schedulePayemnt?.journalEntries?.forEach((journalEntry) => {
        this.scheduledPaymentsGrossAmount += journalEntry.lineItemValues.gross;
        this.scheduledPaymentsNetAmount += journalEntry.lineItemValues.net;
        this.scheduledPaymentsTaxAmount += journalEntry.lineItemValues.taxAmount;
      });
    });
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
    private translateService: TranslateService,
    private utilsService: UtilsService,
    private positionService: PositionService,
  ) {}

  ngOnInit() {
    this.initializeTaxTypeSubject();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { formGroup } = changes;
    if (formGroup?.currentValue) {
      setTimeout(() => {
        this.setFormGroupValidation();
        this.onChangePositions();
        this.prefillAccountingData(this.accountingData, formGroup?.currentValue?.value?.positions?.[0]?.id);
        if (this.formPositions.at(0)) {
          this.addPositionRecurringHandlers(this.formPositions.at(0));
        }
      }, 0);
    }
  }

  private initializeTaxTypeSubject(): void {
    const existingCanUseVAT = this.canUseVATSubject.getValue();
    const taxTypes = this.formPositions.controls.map((control, index) => {
      const taxRate = control.get('taxBookingAccountId')?.value ?? this.noneTaxAccountType;
      const vatType = control.get('vatType')?.value;
      return { taxRate, vatType: vatType || null };
    });

    const canUseVAT = this.formPositions.controls.map((control, index) => {
      const taxRate = control.get('taxBookingAccountId')?.value;
      return (
        existingCanUseVAT[index] ??
        (taxRate &&
          taxRate !== TaxAccountType.I_NONE &&
          taxRate !== TaxAccountType.O_NONE &&
          taxRate !== TaxAccountType.IO &&
          taxRate !== TaxAccountType.O0)
      );
    });

    this.taxTypeSubject.next(taxTypes);
    this.canUseVATSubject.next(canUseVAT);
  }

  public accountInputClicked(accountInputClicked: boolean) {
    if (accountInputClicked) {
      this.accountWasClicked = true;
    }
  }

  public showBruttoSumUpError(positionControls): boolean {
    if (!positionControls?.betrag?.touched) {
      return false;
    }
    let result;
    if (!this.isReversedChargeTaxAmount(positionControls?.taxBookingAccountId?.value)) {
      result =
        currency((positionControls?.ust?.value || 0) + (positionControls?.netto?.value || 0)).value !==
        currency(positionControls?.betrag?.value).value;
    } else {
      result =
        currency(positionControls?.netto?.value || 0).value !==
        currency(positionControls?.betrag?.value).value;
    }
    return result;
  }

  public checkNettoAndUstSum(positionControls) {
    if (this.showBruttoSumUpError(positionControls)) {
      this.setErrorsForNettoAndUstSumUp(positionControls, { bruttoSumUpError: true });
    } else {
      this.setErrorsForNettoAndUstSumUp(positionControls, null);
    }
  }

  private setErrorsForNettoAndUstSumUp(positionControls, error: null | Record<string, boolean>): void {
    positionControls?.ust?.setErrors(error);
    positionControls?.taxBookingAccountId?.setErrors(error);
    positionControls?.netto?.setErrors(error);
    positionControls?.betrag?.setErrors(error);

    positionControls?.netto?.markAsTouched();
    positionControls?.ust?.markAsTouched();
    positionControls?.taxBookingAccountId?.markAsTouched();
    positionControls?.betrag?.markAsTouched();
  }

  private setFormGroupValidation(): void {
    const positionsArray = this.formPositions.getRawValue();
    positionsArray.forEach((item, i) => {
      this.addPositionValidationHandlers(this.formPositions.at(i));
      this.addPositionTaxQuotaHandlers(this.formPositions.at(i), i);
    });
  }

  private onChangePositions(): void {
    this.formPositions.valueChanges.pipe(untilDestroyed(this)).subscribe(() => {
      this.summ = this.formPositions.getRawValue().reduce(
        (initSum, { netto, ust, taxBookingAccountId }) => {
          const sum = {
            netto: initSum.netto + netto,
            ust: initSum.ust + (this.isReversedChargeTaxAmount(taxBookingAccountId) ? 0 : ust),
          };
          this.totalAmountChange.emit(sum.netto + sum.ust);
          return sum;
        },
        { netto: 0, ust: 0 },
      );
    });
  }

  public isRecurringCheckboxHandler(event: MatCheckboxChange, index: number): void {
    setTimeout(() => {
      if (!event.checked) {
        this.formPositions.at(index).get('isRecurring').markAsUntouched();
        this.formPositions.at(index).get('isRecurring').markAsPristine();
      }
    }, 0);
  }

  public isAdvancedToggleHandler(index: number): void {
    setTimeout(() => {
      this.formPositions.at(index).get('isAdvanced').markAsUntouched();
      this.formPositions.at(index).get('isAdvanced').markAsPristine();
    }, 0);
  }

  private prefillAccountingData(accounting: JournalEntryAccounting, id: number): void {
    if (!id) {
      const { year, month } = accounting?.preliminaryVatReturnDate || { year: null, month: null };
      if (year) {
        this.prefillValue('preliminaryVatReturnDate', year, 'year', true);
        this.updateVatReturnDateForAllPositions();
      }
      if (month) {
        this.prefillValue('preliminaryVatReturnDate', month, 'month', true);
        this.updateVatReturnDateForAllPositions();
      }

      if (accounting?.serviceDateStart) {
        this.prefillValue('serviceDateStart', accounting?.serviceDateStart, '', true);
      }
      if (accounting?.serviceDateStart) {
        this.prefillValue('serviceDateEnd', accounting?.serviceDateEnd, '', true);
      }
    }
  }

  private isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  get formPositions(): FormArray {
    return this.formGroup.get('positions') as FormArray;
  }

  public setValue(key: string, value: unknown, index: number): void {
    this.formPositions.at(index).patchValue({ [key]: value });
  }

  public removePosition(position: FormGroup, index: number, positionsLength: number): void {
    if (position.controls?.id?.value) {
      this.deleteJournalEntry.emit(position.controls.id.value);
    } else if (positionsLength > 1) {
      this.formPositions.removeAt(index);
    } else {
      this.accountsSelectComponent.resetValueAndAccountFilter();
      position.reset();
      this.prefillAccountingData(this.accountingData, null);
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
    this.setDefaultTaxValue(index);
    this.setDefaultAccount(index);
    this.formPositions.at(index).patchValue({ ...this.accountingData, costCenter1Id, costCenter2Id });
    this.createOnlyScheduledPaymentInstancesIfRegularApproved(index);
  }

  public setDefaultAccount(i: number) {
    if (this.selectedPartner?.preferredBookingAccountId) {
      this.formPositions
        .at(i)
        .get(this.accountFormName)
        .setValue(this.selectedPartner?.preferredBookingAccountId);
    }
  }

  public setDefaultTaxValue(i: number) {
    this.formPositions
      .at(i)
      .get('taxBookingAccountId')
      .setValue(this.noneTaxAccountType, { emitEvent: true });
  }

  private addPositionValidationHandlers(formGroup: AbstractControl): void {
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

    formGroup
      .get('taxBookingAccountId')
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((value) => {
        this.changeTaxRate(value, this.formPositions.controls.indexOf(formGroup));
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
  }

  public handleTaxChange(value: string | number, i: number): void {
    if (!value) {
      this.setDefaultTaxValue(i);
    }
    this.isReverseChargeValuesArray[i] = this.accountService.isIdOfReverseChargeTaxAccountGroup(value);
    if (i === 0 && value) {
      this.isReverseChargeTaxGroupType = this.isReverseChargeValuesArray[i];
      this.isReverseChargeTaxGroupTypeSelected.emit(this.isReverseChargeTaxGroupType);
    }
  }

  public changeNetto(netto: number, index: number): void {
    if (this.isReversedChargeTaxAmount(this.formPositions.at(index).get('taxBookingAccountId').value)) {
      const nettoToCurrency = currency(netto).value;
      const taxBookingAccountId = this.formPositions.at(index)?.get('taxBookingAccountId').value;
      const taxRateValue = currency(this.getTaxRate(index, taxBookingAccountId)?.value).value;
      const ustValue = currency(nettoToCurrency * taxRateValue).value;
      this.setValue('ust', ustValue, index);
    }
  }

  public changeBetrag(betrag: number, index: number): void {
    if (this.formPositions.at(index)?.get('taxBookingAccountId').value === null) {
      this.changeTaxRate(this.noneTaxAccountType, index);
    }
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositions.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = currency(this.getTaxRate(index, taxBookingAccountId)?.value).value;
    const netto = currency(betragToCurrency / (1 + taxRateValue)).value;
    if (this.isReversedChargeTaxAmount(this.formPositions.at(index).get('taxBookingAccountId').value)) {
      const ustValue = currency(betragToCurrency * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', +betrag, index);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', netto, index);
    }
  }

  public changeTaxRate(id: TaxAccountType, index: number): void {
    const { value } = this.getTaxRate(index, id);
    const vatTypeControl = this.formPositions.at(index).get('vatType');
    const taxRateControl = this.formPositions.at(index).get('taxBookingAccountId');
    const canUseVAT = [...this.canUseVATSubject.getValue()];

    canUseVAT[index] =
      id &&
      id !== TaxAccountType.I_NONE &&
      id !== TaxAccountType.O_NONE &&
      id !== TaxAccountType.IO &&
      id !== TaxAccountType.O0;

    this.canUseVATSubject.next(canUseVAT);

    switch (true) {
      case canUseVAT[index] && (vatTypeControl.value === null || vatTypeControl.value === undefined):
        this.updateTaxTypeSubject({ taxRate: id, vatType: 'VAT_100' }, index);
        break;
      case canUseVAT[index] && vatTypeControl.value !== null && vatTypeControl.value !== undefined:
        this.updateTaxTypeSubject({ taxRate: id, vatType: vatTypeControl.value }, index);
        break;
      case !canUseVAT[index] && !id:
        this.updateTaxTypeSubject({ taxRate: this.noneTaxAccountType, vatType: null }, index);
        taxRateControl.setValue(this.noneTaxAccountType);
        break;
      default:
        this.updateTaxTypeSubject({ taxRate: id, vatType: null }, index);
        break;
    }

    const netto = this.formPositions.at(index).get('netto').value;
    const betrag = currency(this.formPositions.at(index).get('betrag').value).value;
    const calculatedNetto = currency(betrag / (1 + value)).value;
    const taxRateValue = currency(this.getTaxRate(index, id)?.value).value;

    if (
      netto &&
      this.isReversedChargeTaxAmount(this.formPositions.at(index).get('taxBookingAccountId').value)
    ) {
      const ustValue = currency(betrag * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', betrag, index);
    } else if (betrag) {
      const ustValue = currency(betrag - calculatedNetto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', calculatedNetto, index);
    }
    this.handleTaxChange(id, index);
  }

  /**
   * Updates the fields of the taxTypeSubject with new values and updates the vatType in the formControl if necessary.
   * Updating vatType to null is necessary if we have taxRate of I_0, O_0 or NONE.
   * If we had vatType null and select a taxRate which requires a vatType it sets it to VAT_100 by default.
   * @param updates An object containing the fields to update with their new values.
   */
  private updateTaxTypeSubject(updates: { taxRate?: string; vatType?: string | null }, index: number) {
    const vatTypeControl = this.formPositions.at(index).get('vatType');
    vatTypeControl.setValue(updates.vatType ?? null);

    const currentTaxTypes = [...this.taxTypeSubject.getValue()];
    const updatedTaxTypes = { ...currentTaxTypes[index], ...updates };
    currentTaxTypes[index] = updatedTaxTypes;

    this.taxTypeSubject.next(currentTaxTypes);
  }

  public setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      const netto = this.formPositions.at(index).get('netto').value;
      if (netto) {
        const betrag = (+netto).toFixed(2);
        this.setValue('betrag', betrag, index);
      } else {
        this.setValue('betrag', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  public prefillValue(name: string, value: string | number, subName?: string, force = false): void {
    this.formPositions.controls.forEach((item) => {
      const formGroup = item as FormArray;
      const positionItem = subName ? formGroup?.controls[name]?.controls[subName] : formGroup?.controls[name];
      if (!positionItem.value || force) {
        positionItem.patchValue(value);
      }
    });
  }

  public onSavePaymentInstances(): void {
    this.savePaymentInstances.emit();
    this.formGroup.markAsUntouched();
    this.formGroup.markAsPristine();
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

  public onServiceDateEndChange(date: Date, positionIndex: number): void {
    if (this.isScheduledPaymentInstance) {
      this.onChangeUstVaDates(date, positionIndex);
    }
  }

  public onChangeUstVaDates(date: Date, positionIndex: number): void {
    this.formService.prefillPreliminaryVatReturnDateByServiceDate(
      this.utilsService.dateToISOString(date),
      null,
      this.formPositions.controls.at(positionIndex).get('preliminaryVatReturnDate'),
    );
  }

  public selectVatType(type: string, index: number): void {
    this.updateTaxTypeSubject({ vatType: type }, index);
  }

  formDisabled(): boolean {
    if (this.isDisabled) {
      return true;
    }
    if (this.isPrefilled) {
      this.formGroup.markAsDirty();
    }
    return !this.formGroup.dirty || this.formGroup.invalid;
  }
}
