import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
  PaymentAccount,
  PaymentAccountObj,
  AccountType,
  PaymentAccountStatus,
} from '@app/core/models';

@Component({
  selector: 'do-payment-method-select',
  templateUrl: './payment-method-select.component.html',
  styleUrls: ['./payment-method-select.component.scss'],
})
export class PaymentMethodSelectComponent {
  // tslint:disable-next-line:variable-name
  _disabled: boolean;

  // tslint:disable-next-line:variable-name
  _formGroup: FormGroup;

  _paymentAccounts: PaymentAccount[] = [];

  _selectedValue: PaymentAccountObj;

  accountType = AccountType;

  accountStatus = PaymentAccountStatus;

  private refObjectId: number;

  private originalPaymentAccounts: PaymentAccount[] = [];

  @Input() tooltip: string;

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
    if (disabled && this._formGroup) {
      this.clearSelect();
    }
    const action = disabled ? 'disable' : 'enable';
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(
      () =>
        this._formGroup && this._formGroup.controls.paymentAccount[action](),
      10,
    );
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
    }
  }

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
    if (
      this._selectedValue &&
      this._selectedValue.id &&
      this._paymentAccounts.length &&
      this._formGroup
    ) {
      this.setPaymentMethod(this._selectedValue);
    }

    this.filterAccountsByRefObject();
  }

  @Input() set selectedValue(selectedValue: PaymentAccountObj) {
    this._selectedValue = selectedValue;
    if (this._paymentAccounts.length && this._formGroup) {
      this.setPaymentMethod(this._selectedValue);
    }
  }

  // tslint:disable-next-line:no-output-on-prefix
  @Output() onSelectPaymentAccount = new EventEmitter<any>();

  private filterAccountsByRefObject() {
    if (this.originalPaymentAccounts && this.refObjectId) {
      this._paymentAccounts = this.originalPaymentAccounts.filter(
        (account) => account.refObjectId === this.refObjectId,
      );
    }
  }

  setPaymentMethod(selectedValue) {
    let paymentAccount;
    const bankAccounts = this._paymentAccounts.filter(
      (item) => item.accountType === AccountType.BANK_ACCOUNT,
    );
    const cashBookAccounts = this._paymentAccounts.filter(
      (item) => item.accountType === AccountType.CASH_BOOK,
    );
    if (selectedValue && selectedValue.type === AccountType.BANK_ACCOUNT) {
      paymentAccount = bankAccounts.find(
        (account) => account.id === selectedValue.id,
      );
    } else if (selectedValue && selectedValue.type === AccountType.CASH_BOOK) {
      paymentAccount = cashBookAccounts.find(
        (account) => account.id === selectedValue.id,
      );
    } else {
      paymentAccount = null;
    }
    this._formGroup.controls.paymentAccount.patchValue(paymentAccount);
    this.onSelectPaymentAccount.emit(paymentAccount);
  }

  selectPaymentMethod(paymentAccount) {
    this.onSelectPaymentAccount.emit(paymentAccount);
  }

  clearSelect() {
    this._formGroup.controls.paymentAccount.patchValue(null);
  }
}
