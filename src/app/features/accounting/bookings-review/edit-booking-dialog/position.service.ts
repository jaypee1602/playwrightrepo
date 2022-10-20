import { Injectable } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { TaxAccountGroup, TaxAccountGroupType, TaxAccountType } from '@app/core/models';
import { AccountService } from '@app/core/services';
import { BookingCalculationService } from '@app/core/services/booking-calculation.service';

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
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const { value, account } = this.getTaxRate(taxBookingAccountId);
    let ust;
    if (account && account.id !== TaxAccountType.custom) {
      ust = this.bookingCalculationService.calculateUst(netto, value);
      this.setValue('ust', ust, index);
    } else {
      ust = this.formPositionsArray.at(index).get('ust').value;
    }
    const betrag = +((+netto || 0) + (ust || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  public changeBetrag(betrag: number, index: number): void {
    const taxBookingAccountId = this.formPositionsArray.at(index)?.get('taxBookingAccountId').value;
    const taxRateValue = this.getTaxRate(taxBookingAccountId)?.value;
    const netto = +(betrag / (1 + taxRateValue)).toFixed(2);
    this.changeNetto(netto, index);
  }

  public changeUst(value: number, index: number): void {
    const netto = this.formPositionsArray.at(index).get('netto').value;
    const betrag = +(+value + (netto || 0)).toFixed(2);
    this.setValue('betrag', betrag, index);
  }

  public changeTaxRate(id: number, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(id);
    const netto = this.formPositionsArray.at(index).get('netto').value;
    if (netto) {
      const ust = this.bookingCalculationService.calculateUst(netto, value);
      this.setValue('ust', ust, index);
      const betrag = +(netto + ust).toFixed(2);
      this.setValue('betrag', betrag, index);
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
        ? TaxAccountGroupType.REVERSE_CHARGE
        : TaxAccountGroupType.STANDARD;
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
      const netto = this.formPositionsArray.at(index).get('netto').value;
      if (netto) {
        const betrag = +netto.toFixed(2);
        this.setValue('betrag', betrag, index);
      } else {
        this.setValue('betrag', null, index);
      }
      this.setValue('ust', null, index);
    }
  }

  private setValue(key: string, value: unknown, index: number): void {
    this.formPositionsArray.at(index).patchValue({ [key]: value });
  }
}
