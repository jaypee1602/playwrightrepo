import { Directive, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AccountService } from '@app/shared/services/local';
import { TaxAccountType } from '@app/shared/models';
import currency from 'currency.js';
import { REVERSE_CHARGE_TAX_ACCOUNT_GROUPS } from '@app/shared/constants/tax-accounts.constants';

@Directive({
  selector: '[doCalculateAmounts]'
})
export class CalculateAmountsDirective implements OnChanges {
  @Input() formGroup: FormGroup;
  @Input() index: number;

  constructor(private accountService: AccountService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.formGroup.currentValue || changes.index) {
      this.calculateAmounts();
    }
  }

  public calculateAmounts(): void {
    const betrag = this.formGroup.controls.betrag.value;
    const taxBookingAccountId = this.formGroup.controls.taxBookingAccountId.value;
    const taxRate = this.getTaxRate(this.index, taxBookingAccountId).value;

    const betragToCurrency = currency(betrag).value;
    const netto = currency(betragToCurrency / (1 + taxRate)).value;

    if (this.isReversedChargeTaxAmount(taxBookingAccountId)) {
      const ustValue = currency(betragToCurrency * taxRate).value;
      this.setValue('ust', ustValue);
      this.setValue('netto', betragToCurrency);
    } else {
      const ustValue = currency(betragToCurrency - netto).value;
      this.setValue('ust', ustValue);
      this.setValue('netto', netto);
    }
  }

  private getTaxRate(index: number, id?: string | number): { value: number; account: any; taxAccountId: number } {
    const taxAccountId = id || this.formGroup.get(`positions.${index}.taxBookingAccountId`).value;
    const account = this.accountService.getTaxAccountGroupById(taxAccountId);
    return { value: account?.value, account, taxAccountId };
  }

  private isReversedChargeTaxAmount(id: string): boolean {
    return REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.some((item) => item.id === id);
  }

  private setValue(key: string, value: unknown): void {
    this.formGroup.patchValue({ [key]: value });
  }
}