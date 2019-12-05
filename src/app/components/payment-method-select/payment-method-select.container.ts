import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PaymentAccount} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getPaymentsAll, getPaymentsByAccountType} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {PaymentsActions} from '@app/core/entities/payments';
import {Observable} from 'rxjs';

@Component({
  selector: 'do-payment-method-select-container',
  templateUrl: './payment-method-select.container.html'
})
export class PaymentMethodSelectContainer implements OnInit {

  _formGroup: FormGroup;
  paymentAccounts$: Observable<any>;

  @Input() selectedId: number;

  @Input() disabled: boolean;

  @Input() tooltip: string;

  @Output() onSelectPaymentAccount = new EventEmitter<PaymentAccount>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set filterByAccountType(accountType: string) {
    if (accountType) {
      this.paymentAccounts$ = this.store.select(getPaymentsByAccountType, {accountType});
    }
  }

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.paymentAccounts$ = this.store.select(getPaymentsAll);
    this._formGroup = this.fb.group({
      paymentAccountId: ['']
    });
  }

  ngOnInit() {
  }

}
