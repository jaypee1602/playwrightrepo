import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {CashBook, PaymentAccount, PaymentAccountObj} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {combineLatest, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getCashBooksAll, getPaymentsAll} from '@app/core/entities';
import {PaymentsActions} from '@app/core/entities/payments';
import {CashBooksActions} from '@app/core/entities/cashBooks';

@Component({
  selector: 'do-payment-method-select-container',
  templateUrl: './payment-method-select.container.html'
})
export class PaymentMethodSelectContainer implements OnInit, OnDestroy {

  _formGroup: FormGroup;
  paymentAccounts$: any;
  cashBookAccounts: CashBook[] = [];

  private subscription: Subscription = new Subscription();

  @Input() selectedValue: PaymentAccountObj;

  @Input() disabled: boolean;

  @Input() tooltip: string;
  @Input() limitByRefObject: number;

  @Output() onSelectPaymentAccount = new EventEmitter<PaymentAccount>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set displayCashBooks(displayCashBooks: boolean) {
    if (displayCashBooks) {
      this.getCashBookAccounts();
      this.getAllPaymentAccounts();
    }
  }

  constructor(
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.getBankAccounts();
    this._formGroup = this.fb.group({
      paymentAccount: ['']
    });
  }

  ngOnInit() {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
  }

  getBankAccounts() {
    this.paymentAccounts$ = this.store.select(getPaymentsAll);
  }

  getCashBookAccounts() {
    const cashBooksSubscription = this.store.select(getCashBooksAll).subscribe(cashBooks => this.cashBookAccounts = cashBooks);
    this.subscription.add(cashBooksSubscription);
    if (this.cashBookAccounts && !this.cashBookAccounts.length) {
      this.store.dispatch(CashBooksActions.CashBooksLoad());
    }
  }

  getAllPaymentAccounts() {
    this.paymentAccounts$ = combineLatest([this.store.select(getPaymentsAll), this.store.select(getCashBooksAll)]);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
