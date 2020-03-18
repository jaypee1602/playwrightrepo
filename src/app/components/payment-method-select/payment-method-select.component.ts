import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {CashBook, PaymentAccount, PaymentAccountInterface} from '@app/core/models';

@Component({
  selector: 'do-payment-method-select',
  templateUrl: './payment-method-select.component.html',
  styleUrls: ['./payment-method-select.component.scss']
})
export class PaymentMethodSelectComponent implements OnInit, OnChanges {

  // tslint:disable-next-line:variable-name
  _disabled: boolean;
  // tslint:disable-next-line:variable-name
  _formGroup: FormGroup;

  @Input() paymentAccounts: PaymentAccountInterface[];

  @Input() selectedId: number;

  @Input() tooltip: string;

  @Input() set disabled(disabled: boolean) {
    this._disabled = disabled;
    if (disabled && this._formGroup) {
      this.clearSelect();
    }
    const action = disabled ? 'disable' : 'enable';
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup && this._formGroup.controls.paymentAccountId[action](), 10);
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
    if (this._disabled) {
      this.clearSelect();
    }
  }

  // tslint:disable-next-line:no-output-on-prefix
  @Output() onSelectPaymentAccount = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.paymentAccounts && changes.paymentAccounts.currentValue.length > 0) {
      const id = changes.selectedId ? changes.selectedId.currentValue : this.selectedId;
      if (id) {
        this.selectPaymentMethod(id);
      }
    }
  }

  selectPaymentMethod(id) {
    const paymentAccount = this.paymentAccounts.find(account => account.id === id);
    this.onSelectPaymentAccount.emit(paymentAccount);
    if (paymentAccount) {
      this._formGroup.controls.paymentAccountId.patchValue(paymentAccount.id);
    }
  }

  clearSelect() {
    this._formGroup.controls.paymentAccountId.patchValue(null);
  }

}
