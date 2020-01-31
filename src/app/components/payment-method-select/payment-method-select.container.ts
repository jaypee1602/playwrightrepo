import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {CashBook, PaymentAccount} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getPaymentsAll} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {PaymentsActions} from '@app/core/entities/payments';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-payment-method-select-container',
  templateUrl: './payment-method-select.container.html'
})
export class PaymentMethodSelectContainer implements OnInit, OnDestroy {

  _formGroup: FormGroup;
  paymentAccounts: PaymentAccount[] | CashBook[];

  private subscription: Subscription = new Subscription();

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
      const paymentsSubscription = this.store.select(getPaymentsAll).subscribe(data => {
        this.paymentAccounts = data.filter(account => account.accountType === accountType);
      });
      this.subscription.add(paymentsSubscription);
    }
  }

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe(data => this.paymentAccounts = data);
    this.subscription.add(paymentsSubscription);
    this._formGroup = this.fb.group({
      paymentAccountId: ['']
    });
  }

  ngOnInit() {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
