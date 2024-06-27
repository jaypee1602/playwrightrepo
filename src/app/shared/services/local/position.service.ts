import { Injectable } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants/tax-accounts.constants';
import { TaxAccountGroup, TaxAccountGroupType, TaxAccountType } from '@app/shared/models';
import { AccountService } from '@app/shared/services/local';
import currency from 'currency.js';

@Injectable({
  providedIn: 'root',
})
export class PositionService {
  private formPositions: FormGroup;

  private formPositionsArray: FormArray;

  public prevTaxGroupType: TaxAccountGroupType;

  constructor(private accountService: AccountService) {}

  public setFormPositions(form: FormGroup): void {
    this.formPositions = form;
    this.formPositionsArray = this.formPositions?.controls?.positions as FormArray;
  }

  public changeBetrag(betrag: number, index: number): void {
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = currency(this.getTaxRate(taxBookingAccountId)?.value).value;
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

  private updateCanUseVAT(): void {
    const updatedCanUseVAT = this.formPositionsArray.controls.map((control) => {
      const taxRate = control.get('taxBookingAccountId')?.value;
      return (
        taxRate &&
        taxRate !== TaxAccountType.NONE &&
        taxRate !== TaxAccountType.IO &&
        taxRate !== TaxAccountType.O0
      );
    });
  }

  public canUseVAT(index: number): boolean {
    if (!this.formPositionsArray) {
      console.error('formPositionsArray is not initialized');
      return false;
    }
    const taxType = this.formPositionsArray.at(index).get('taxBookingAccountId').value;
    return taxType !== TaxAccountType.NONE && taxType !== TaxAccountType.IO && taxType !== TaxAccountType.O0;
  }

  public isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  public changeTaxRate(id: TaxAccountType | string, index: number): void {
    console.log('CHANGING TAX RATE');
    if (!this.formPositionsArray) {
      console.error('formPositionsArray is not initialized');
      return;
    }
    const { value, taxAccountId } = this.getTaxRate(index, id);
    const netto = this.formPositionsArray.at(index).get('netto').value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    const calculatedNetto = currency(betrag / (1 + value)).value;
    const taxRateValue = currency(this.getTaxRate(index, id)?.value).value;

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
    this.calculateAmounts(index);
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

  public calculateAmounts(index: number): void {
    const betrag = this.formPositionsArray.at(index).get('betrag').value;
    const taxBookingAccountId = this.formPositionsArray.at(index).get('taxBookingAccountId').value;
    const taxRate = this.getTaxRate(index, taxBookingAccountId).value;

    const betragToCurrency = currency(betrag).value;
    const netto = currency(betragToCurrency / (1 + taxRate)).value;

    if (this.isReversedChargeTaxAmount(taxBookingAccountId)) {
      const ustValue = currency(betragToCurrency * taxRate).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', betragToCurrency, index);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', netto, index);
    }
  }
}
