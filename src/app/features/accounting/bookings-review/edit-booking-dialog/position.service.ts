import { Injectable } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { TaxAccountGroup, TaxAccountGroupType } from '@app/core/models';
import { AccountService } from '@app/core/services';
import { BookingCalculationService } from '@app/core/services/booking-calculation.service';
import currency from 'currency.js';

@Injectable({
  providedIn: 'root',
})
export class PositionService {
  constructor(
    private accountService: AccountService,
    private bookingCalculationService: BookingCalculationService,
  ) {}

  public formPositions: FormGroup;

  public prevTaxGroupType: TaxAccountGroupType;

  get formPositionsArray(): FormArray {
    return this.formPositions?.controls?.positions as FormArray;
  }

  public setformPositions(form: FormGroup) {
    this.formPositions = form;
  }

  public changeNetto(netto: number, index: number): void {
    const nettoToCurrency = currency(netto).value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    if (nettoToCurrency > betrag) {
      this.setValue('netto', betrag, index);
    }
  }

  public changeBetrag(betrag: number, index: number): void {
    const betragToCurrency = currency(betrag).value;
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = currency(this.getTaxRate(taxBookingAccountId)?.value).value;
    const ustValue = currency(betragToCurrency * taxRateValue).value;
    const netto =
      currency(betragToCurrency - ustValue).value >= 0 ? currency(betragToCurrency - ustValue).value : 0;

    this.setValue('ust', ustValue, index);
    this.setValue('netto', netto, index);
  }

  public changeUst(value: number, index: number): void {
    const ustToCurrency = currency(value).value;
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    const netto = currency(betrag - ustToCurrency).value >= 0 ? currency(betrag - ustToCurrency).value : 0;

    this.setValue('netto', netto, index);
  }

  public changeTaxRate(id: number, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(id);
    const betrag = currency(this.formPositionsArray.at(index).get('betrag').value).value;
    if (betrag) {
      const ust = currency(betrag * value).value;
      this.setValue('ust', ust, index);
      const netto = currency(betrag - ust).value;
      this.setValue('netto', netto, index);
    }
    this.handleTaxGroupType(taxAccountId, index);
  }

  private getTaxRate(taxBookingAccountId: number): {
    value: number;
    taxAccountId: number;
    account: TaxAccountGroup;
  } {
    const taxAccountId = taxBookingAccountId;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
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
