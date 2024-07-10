import { Injectable } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants';
import { TaxAccountGroup, TaxAccountGroupType } from '@app/shared/models';
import { AccountService } from '@app/shared/services/local';
import currency from 'currency.js';

@Injectable({
  providedIn: 'root',
})
export class PositionService {
  constructor(private accountService: AccountService) {}

  public formPositions: FormGroup;

  public prevTaxGroupType: TaxAccountGroupType;

  get formPositionsArray(): FormArray {
    return this.formPositions?.controls?.positions as FormArray;
  }

  public setformPositions(form: FormGroup) {
    this.formPositions = form;
  }

  public changeBetrag(betrag: number, index: number): void {
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = currency(this.getTaxRate(taxBookingAccountId)?.value).value;
    const netto = currency(betragToCurrency / (1 + taxRateValue)).value;
    if (this.isReversedChargeTaxAmount(taxBookingAccountId)) {
      const ustValue = currency(betragToCurrency * taxRateValue).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', +betrag, index);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue, index);
      this.setValue('netto', netto, index);
    }
  }

  public changeUst(value: number, index: number): void {
    const ustToCurrency = currency(value).value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    const netto = currency(betrag - ustToCurrency).value >= 0 ? currency(betrag - ustToCurrency).value : 0;

    this.setValue('netto', netto, index);
  }

  public changeTaxRate(id: number | string, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(id);
    const netto = this.formPositionsArray.at(index).get('netto').value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    const calculatedNetto = currency(betrag / (1 + value)).value;
    const taxRateValue = currency(this.getTaxRate(id)?.value).value;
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
    this.handleTaxGroupType(taxAccountId, index);
  }

  private getTaxRate(taxBookingAccountId: number | string): {
    value: number;
    taxAccountId: number | string;
    account: TaxAccountGroup;
  } {
    const taxAccountId = taxBookingAccountId;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  public isReversedChargeTaxAmount(id: string): boolean {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  private handleTaxGroupType(value: string | number, i: number): void {
    if (i === 0 && value) {
      const currTaxGroupType = this.accountService.isIdOfReverseChargeTaxAccountGroup(value)
        ? TaxAccountGroupType.INCOMING
        : TaxAccountGroupType.OUTGOING;
      if (currTaxGroupType !== this.prevTaxGroupType) {
        this.formPositionsArray.controls.forEach((item, index) => {
          this.setFieldsAfterTaxTypeChange(index);
        });
      }
      this.prevTaxGroupType = currTaxGroupType;
    }
  }

  private setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      this.setValue('taxBookingAccountId', null, index);
      const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
      if (betrag) {
        const netto = betrag;
        this.setValue('netto', netto, index);
      } else {
        this.setValue('netto', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  private setValue(key: string, value: unknown, index: number): void {
    this.formPositionsArray.at(index).patchValue({ [key]: value });
  }
}
