import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
  PaymentAccountObj,
  PaymentAccountStatus,
  CashBook,
  BankAccount,
  PaymentAccountType,
} from '@app/shared/models';
import { FloatLabelType, MatFormFieldAppearance } from '@angular/material/form-field';
import { OUTLINE } from '@app/shared/constants';

@Component({
  selector: 'do-payment-method-select',
  templateUrl: './payment-method-select.component.html',
  styleUrls: ['./payment-method-select.component.scss'],
})
export class PaymentMethodSelectComponent implements OnChanges {
  _disabled: boolean;

  _formGroup: FormGroup;

  _paymentAccounts: (BankAccount | CashBook)[] | BankAccount[] | CashBook[] = [];

  _selectedValue: PaymentAccountObj;

  paymentAccountType = PaymentAccountType;

  accountStatus = PaymentAccountStatus;

  private refObjectId: number;

  private originalPaymentAccounts: (BankAccount | CashBook)[] | BankAccount[] | CashBook[] = [];

  public outline = OUTLINE;

  @Input() floatLabel: FloatLabelType;

  @Input() forceFloatLabel: boolean;

  @Input() tooltip: string;

  @Input() appearance: MatFormFieldAppearance;

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
    if (disabled && this._formGroup) {
      this.clearSelect();
    }
    const action = disabled ? 'disable' : 'enable';
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup && this._formGroup.controls.paymentAccount[action](), 10);
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
    if (this._disabled) {
      this.clearSelect();
    }
  }

  @Input() set limitByRefObject(refObjectId: number) {
    if (refObjectId) {
      this.refObjectId = refObjectId;
      this.filterAccountsByRefObject();
    } else {
      this._paymentAccounts = this.originalPaymentAccounts;
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  @Input() set paymentAccounts(payments) {
    // Here we make checking for array to avoid chromium browser bug with input updating problem
    // (value which we get after subscribing not trigger @Input() update)
    if (payments && Array.isArray(payments[0])) {
      const [paymentAccounts, cashBookAccounts] = payments;
      this.originalPaymentAccounts = [...paymentAccounts, ...cashBookAccounts];
    } else {
      this.originalPaymentAccounts = payments;
    }
    this._paymentAccounts = this.originalPaymentAccounts;
    if (this._selectedValue?.id && this._paymentAccounts.length && this._formGroup) {
      this.setPaymentMethod(this._selectedValue);
    }

    this.filterAccountsByRefObject();
  }

  @Input() selectedValue: PaymentAccountObj;

  @Output() selectPaymentAccount = new EventEmitter<BankAccount | CashBook>();

  @Output() selectOnlyPaymentAccount = new EventEmitter<BankAccount | CashBook>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.paymentAccounts || changes?.selectedValue) this.setSelectedValue(this.selectedValue);
  }

  private filterAccountsByRefObject() {
    if (this.originalPaymentAccounts && this.refObjectId) {
      this._paymentAccounts = this.originalPaymentAccounts.filter(
        (account) => account?.refObjectId === this.refObjectId,
      );
    }
  }

  private setSelectedValue(value: PaymentAccountObj): void {
    this._selectedValue = value;
    if (this._paymentAccounts?.length && this._formGroup) {
      this.setPaymentMethod(value);
    }
  }

  setPaymentMethod(selectedValue: PaymentAccountObj): void {
    let paymentAccount;
    const bankAccounts = this._paymentAccounts.filter(
      (item) => item.accountType === PaymentAccountType.BANK_ACCOUNT,
    );
    const cashBookAccounts = this._paymentAccounts.filter(
      (item) => item.accountType === PaymentAccountType.CASH_BOOK,
    );
    if (selectedValue && selectedValue.type === PaymentAccountType.BANK_ACCOUNT) {
      paymentAccount = bankAccounts.find((account) => account.id === selectedValue.id);
    } else if (selectedValue && selectedValue.type === PaymentAccountType.CASH_BOOK) {
      paymentAccount = cashBookAccounts.find((account) => account.id === selectedValue.id);
    } else {
      paymentAccount = null;
    }
    this._formGroup.controls.paymentAccount.patchValue(paymentAccount);
    this.selectPaymentAccount.emit(paymentAccount);
  }

  selectPaymentMethod(paymentAccount: BankAccount): void {
    this.selectPaymentAccount.emit(paymentAccount);
    this.selectOnlyPaymentAccount.emit(paymentAccount);
  }

  clearSelect(): void {
    this._formGroup.controls.paymentAccount.patchValue(null);
  }
}
