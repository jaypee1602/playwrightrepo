import { Injectable } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants/tax-accounts.constants';
import {
  JournalEntry,
  JournalEntrySourceType,
  NodeTypeIds,
  TaxAccountGroup,
  TaxAccountGroupType,
  TaxAccountType,
} from '@app/shared/models';
import { AccountService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import currency from 'currency.js';
import { BehaviorSubject } from 'rxjs';

@UntilDestroy()
@Injectable({
  providedIn: 'root',
})
export class PositionService {
  private formPositions: FormGroup;

  private formPositionsArray: FormArray;

  public prevTaxGroupType: TaxAccountGroupType;

  private taxTypeSubject = new BehaviorSubject<{ taxRate: string; vatType: string }[]>([]);

  private canUseVATSubject = new BehaviorSubject<boolean[]>([]);

  constructor(
    private accountService: AccountService,
    private formBuilder: FormBuilder,
  ) {}

  public setFormPositions(form: FormGroup): void {
    this.formPositions = form;
    this.formPositionsArray = this.formPositions?.controls?.positions as FormArray;
  }

  public changeBetrag(betrag: number, index: number, refObjectType?: string): void {
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue =
      refObjectType === NodeTypeIds.RefPerson ? 0 : this.getTaxRate(index, taxBookingAccountId).value;
    const netto = currency(betragToCurrency / (1 + taxRateValue)).value;
    const ustValue = currency(betragToCurrency - netto).value;
    this.setValue('ust', ustValue, index);
    this.setValue('netto', netto, index);
  }

  private getTaxRate(
    index: number,
    id?: string | number,
  ): { value: number; account: TaxAccountGroup; taxAccountId: number } {
    const taxAccountId = id || this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  private setValue(key: string, value: unknown, index: number): void {
    this.formPositionsArray.at(index).patchValue({ [key]: value });
  }

  public updateCanUseVAT(): void {
    const updatedCanUseVAT = this.formPositionsArray.controls.map((control) => {
      const taxRate = control.get('taxBookingAccountId')?.value;
      return (
        taxRate &&
        taxRate !== TaxAccountType.I_NONE &&
        taxRate !== TaxAccountType.O_NONE &&
        taxRate !== TaxAccountType.IO &&
        taxRate !== TaxAccountType.O0
      );
    });
    this.canUseVATSubject.next(updatedCanUseVAT);
  }

  public canUseVAT(index: number): boolean {
    if (!this.formPositionsArray) {
      return false;
    }
    const taxType = this.formPositionsArray.at(index).get('taxBookingAccountId').value;
    return (
      taxType !== TaxAccountType.I_NONE &&
      taxType !== TaxAccountType.O_NONE &&
      taxType !== TaxAccountType.IO &&
      taxType !== TaxAccountType.O0
    );
  }

  public isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  public changeTaxRate(id: TaxAccountType | string, index: number, refObjectType?: string): void {
    if (!this.formPositionsArray) {
      return;
    }
    const updatedCanUseVAT = [...this.canUseVATSubject.value];
    updatedCanUseVAT[index] = this.canUseVAT(index);
    this.canUseVATSubject.next(updatedCanUseVAT);

    const taxTypes = this.taxTypeSubject.value.slice();
    const vatType = this.formPositionsArray.at(index).get('vatType').value;

    let vat: string | null;

    if (this.canUseVATSubject.value[index]) {
      vat = vatType ?? 'VAT_100';
    } else {
      vat = null;
    }

    taxTypes[index] = {
      taxRate: id,
      vatType: vat,
    };

    this.taxTypeSubject.next(taxTypes);
    const { value, taxAccountId } = this.getTaxRate(index, id);
    const netto = this.formPositionsArray.at(index).get('netto').value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    const calculatedNetto = currency(betrag / (1 + value)).value;
    const taxRateValue =
      refObjectType === NodeTypeIds.RefPerson ? 0 : currency(this.getTaxRate(index, id)?.value).value;

    if (
      netto &&
      this.isReversedChargeTaxAmount(this.formPositionsArray.at(index).get('taxBookingAccountId').value)
    ) {
      const ustValue = currency(betrag * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', betrag, index);
    } else if (betrag) {
      const ustValue = currency(betrag - calculatedNetto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', calculatedNetto, index);
    }

    this.updateCanUseVAT();
    this.calculateAmounts(index, refObjectType);
    this.handleTaxGroupType(taxAccountId, index);
  }

  public setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      this.setValue('taxBookingAccountId', 'NONE', index);
      const netto = this.formPositionsArray.at(index).get('netto').value;
      if (netto) {
        const betrag = (+netto).toFixed(2);
        this.setValue('betrag', betrag, index);
      } else {
        this.setValue('betrag', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  public handleTaxGroupType(value: string | number, i: number): void {
    if (i === 0 && value) {
      const currTaxGroupType = this.accountService.isIdOfReverseChargeTaxAccountGroup(value)
        ? TaxAccountGroupType.INCOMING
        : TaxAccountGroupType.OUTGOING;
      if (currTaxGroupType !== this.prevTaxGroupType) {
        this.setFieldsAfterTaxTypeChange(i);
      }
      this.prevTaxGroupType = currTaxGroupType;
    }
  }

  public calculateAmounts(index: number, refObjectType?: string): void {
    const betrag = Number(this.formPositionsArray.at(index).get('betrag').value);
    const taxBookingAccountId = this.formPositionsArray.at(index).get('taxBookingAccountId').value;
    const taxRate =
      refObjectType === NodeTypeIds.RefPerson ? 0 : this.getTaxRate(index, taxBookingAccountId).value;

    const betragToCurrency = currency(betrag).value;
    const netto = currency(betragToCurrency / (1 + taxRate)).value;

    if (this.isReversedChargeTaxAmount(taxBookingAccountId)) {
      const ustValue = currency(betragToCurrency * taxRate).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', betragToCurrency, index);
    } else if (
      this.formPositionsArray.at(index).get('sourceType').value === JournalEntrySourceType.MATCHING
    ) {
      this.setValue('netto', betragToCurrency, index);
      this.setValue('ust', 0, index);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', netto, index);
    }
  }

  private createPreliminaryVatReturnDateGroup(position: any): FormGroup {
    return this.formBuilder.group({
      year: [position?.preliminaryVatReturnDate?.year || null],
      month: [position?.preliminaryVatReturnDate?.month || null],
    });
  }

  private createFormControl(value: any, defaultValue: any): any {
    return [value ?? defaultValue];
  }

  public createFormGroup(
    position?: any,
    isManualBooking: boolean = false,
    taxGroupType?: TaxAccountGroupType,
  ): FormGroup {
    return this.formBuilder.group({
      belegfeld2: this.createFormControl(position?.belegfeld2, ''),
      betrag: this.createFormControl(position?.betrag, isManualBooking ? null : 0),
      bookingDate: this.createFormControl(position?.bookingDate, null),
      bookingNote: this.createFormControl(position?.bookingNote, ''),
      costCenter1Id: this.createFormControl(position?.costCenter1Id, null),
      costCenter2Id: this.createFormControl(position?.costCenter2Id, null),
      currency: this.createFormControl(position?.currency, 'EUR'),
      documentDate: this.createFormControl(position?.documentDate, null),
      gegenKonto: this.createFormControl(position?.gegenKonto, ''),
      id: this.createFormControl(position?.id, null),
      isBookingReviewRecurring: this.createFormControl(position?.isBookingReviewRecurring, false),
      isRecurring: this.createFormControl(position?.isRecurring, false),
      konto: this.createFormControl(position?.konto, ''),
      netto: this.createFormControl(position?.netto, isManualBooking ? null : 0),
      paymentInstanceId: this.createFormControl(position?.paymentInstanceId, null),
      paymentInstanceGroupId: this.createFormControl(position?.paymentInstanceGroupId, null),
      paymentInstance: this.createFormControl(position?.paymentInstance, null),
      paymentInstanceType: this.createFormControl(position?.paymentInstanceType, undefined),
      preliminaryVatReturnDate: this.formBuilder.group({
        year: this.createFormControl(position?.preliminaryVatReturnDate?.year, null),
        month: this.createFormControl(position?.preliminaryVatReturnDate?.month, null),
      }),
      serviceDateEnd: this.createFormControl(position?.serviceDateEnd, null),
      serviceDateStart: this.createFormControl(position?.serviceDateStart, null),
      sourceType: this.createFormControl(position?.sourceType, isManualBooking ? 'MANUAL_BOOKING' : ''),
      taxBookingAccountId: this.createFormControl(
        position?.taxBookingAccountId,
        taxGroupType === TaxAccountGroupType.INCOMING || taxGroupType === TaxAccountGroupType.ALL
          ? TaxAccountType.I_NONE
          : TaxAccountType.O_NONE,
      ),
      ust: this.createFormControl(position?.ust, 0),
      vatType: this.createFormControl(position?.vatType, null),
    });
  }

  public listenToChangesInFormArray(formArray: FormArray) {
    formArray.controls.forEach((control, index) => {
      control
        .get('vatType')
        ?.valueChanges.pipe(untilDestroyed(this))
        .subscribe((vatType) => {
          const taxTypes = this.taxTypeSubject.value;
          taxTypes[index] = {
            ...taxTypes[index],
            vatType,
          };
          this.taxTypeSubject.next(taxTypes);
        });
    });
    this.updateCanUseVAT();
  }

  public getTaxTypeSubject() {
    return this.taxTypeSubject.asObservable();
  }

  public setTaxTypeSubject(taxTypes: { taxRate: string; vatType: string }[]) {
    this.taxTypeSubject.next(taxTypes);
  }

  public getCanUseVATSubject() {
    return this.canUseVATSubject.asObservable();
  }

  public addPosition(formArray: FormArray, sourcePosition: Partial<JournalEntry>, index: number): void {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars

    const { journalEntries = [], ...paymentInstance } = sourcePosition?.paymentInstance || {};
    const newPosition = this.createFormGroup({
      isBookingReviewRecurring: sourcePosition?.isRecurring,
      isRecurring: sourcePosition?.isRecurring,
      preliminaryVatReturnDate: sourcePosition?.preliminaryVatReturnDate,
      paymentInstance,
      paymentInstanceGroupId: sourcePosition?.paymentInstanceGroupId,
    });

    formArray.insert(index + 1, newPosition);

    const currentTaxTypes = this.taxTypeSubject.value;
    currentTaxTypes.push({
      taxRate: newPosition.value.taxBookingAccountId,
      vatType: newPosition.value.vatType,
    });
    this.setTaxTypeSubject(currentTaxTypes);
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

  public setErrorsForNettoAndUstSumUp(positionControls, error: null | Record<string, boolean>): void {
    if (positionControls) {
      positionControls.ust?.setErrors(error);
      positionControls.taxBookingAccountId?.setErrors(error);
      positionControls.netto?.setErrors(error);
      positionControls.betrag?.setErrors(error);

      positionControls.netto?.markAsTouched();
      positionControls.ust?.markAsTouched();
      positionControls.taxBookingAccountId?.markAsTouched();
      positionControls.betrag?.markAsTouched();
    }
  }
}
