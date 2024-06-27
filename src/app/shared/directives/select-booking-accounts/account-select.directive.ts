import { Directive, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AccountService } from '@app/shared/services/local';
import { TaxAccountGroup, TaxAccountGroupType, TaxAccountType } from '@app/shared/models';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants/tax-accounts.constants';
import currency from 'currency.js';
import { BehaviorSubject } from 'rxjs';

@Directive({
  selector: '[doAccountSelect]'
})
export class AccountSelectDirective implements OnInit {
  @Input() formPositions: FormGroup[];
  @Input() isIncomingInvoice: boolean;
  @Input() refObjectType: string;
  @Input() accounts: any[];
  @Input() taxAccountGroupType: TaxAccountGroupType;
  @Input() index: number;
  @Input() taxTypes: {taxRate: TaxAccountType, vatType: string};

  public canUseVATSubject: BehaviorSubject<boolean[]> = new BehaviorSubject<boolean[]>([]);
  public prevTaxGroupType: TaxAccountGroupType;



  @Output() accountChange = new EventEmitter<{ value: number, index: number }>();

  constructor(private accountService: AccountService) {}

  ngOnInit(): void {
    this.taxTypes = {
        taxRate: this.formPositions.at(this.index).get('taxBookingAccountId').value,
        vatType: this.formPositions.at(this.index).get('vatType').value
    }
    console.log("TaxTypes", this.taxTypes);
  }

  onAccountChange(accountId: number, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(index, accountId);
    // Handle account change logic
    this.accountChange.emit({ value: taxAccountId, index });
  }
  
  private isReversedChargeTaxAmount(id: string) {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  private getTaxRate(
    index: number,
    id?: string | number,
  ): { value: number; account: TaxAccountGroup; taxAccountId: number } {
    const taxAccountId = id || this.formPositions.at(index)?.get('taxBookingAccountId').value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  public setValue(key: string, value: unknown, index: number): void {
    this.formPositions.at(index).patchValue({ [key]: value });
  }

  public changeBetrag(betrag: number, index: number): void {
    if (this.formPositions.at(index)?.get('taxBookingAccountId').value === null) {
      console.log("Wooooo");
      this.changeTaxRate(TaxAccountType.NONE, index);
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

  private updateCanUseVAT(): void {
    const updatedCanUseVAT = this.formPositions.map((control) => {
      const taxRate = control.get('taxBookingAccountId')?.value;
      return (
        taxRate &&
        taxRate !== TaxAccountType.NONE &&
        taxRate !== TaxAccountType.IO &&
        taxRate !== TaxAccountType.O0
      );
    });
  
    this.canUseVATSubject.next(updatedCanUseVAT);
  }

  public changeTaxRate(id: TaxAccountType, index: number): void {
    const { value, taxAccountId } = this.getTaxRate(index, id);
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

    this.updateCanUseVAT();
    this.handleTaxGroupType(taxAccountId, index);
    console.log("Can Use VAT", [...this.canUseVATSubject.getValue()][index])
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

  public setFieldsAfterTaxTypeChange(index: number): void {
    if (index > 0) {
      this.setValue('taxBookingAccountId', 'NONE', index);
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
}