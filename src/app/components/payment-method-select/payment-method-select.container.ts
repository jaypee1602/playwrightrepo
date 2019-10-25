import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PaymentAccount} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getPaymentsAll} from '@app/core/entities';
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
  paymentMethods$: Observable<any>;

  @Input() selectedId: number;

  @Input() disabled: boolean;

  @Output() onSelectPaymentMethod = new EventEmitter<PaymentAccount>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.paymentMethods$ = this.store.select(getPaymentsAll);
    this._formGroup = this.fb.group({
      paymentMethodId: ['']
    });
  }

  ngOnInit() {
  }

}
