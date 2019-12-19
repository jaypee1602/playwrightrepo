import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CashBook, PaymentAccount} from '@app/core/models';

@Component({
  selector: 'do-payment-method-select',
  templateUrl: './payment-method-select.component.html',
  styleUrls: ['./payment-method-select.component.scss']
})
export class PaymentMethodSelectComponent implements OnInit {

  _disabled: boolean;
  _formGroup: FormGroup;

  @Input() paymentAccounts: PaymentAccount[] | CashBook[];

  @Input() selectedId: number;

  @Input() tooltip: string;

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
    if (disabled && this._formGroup) {
      this.clearSelect();
    }
    const action = !disabled && disabled !== undefined ? 'enable' : 'disable';
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup && this._formGroup.controls.paymentAccountId[action](), 10);
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
    if (this._disabled) {
      this.clearSelect();
    }
  }

  @Output() onSelectPaymentAccount = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  selectPaymentMethod(id) {
    const paymentAccount = this.paymentAccounts.find(account => account.id === id);
    this.onSelectPaymentAccount.emit(paymentAccount);
  }

  clearSelect() {
    this._formGroup.controls.paymentAccountId.patchValue(null);
  }

}
