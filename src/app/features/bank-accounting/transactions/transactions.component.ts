import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {getPaymentsAll, getTransactionsAll, getTransactionsIsLoading, getPaging} from '@app/core/entities';
import {TransactionsActions} from '@app/core/entities/transactions';
import * as BankAccountingActions from '@app/features/bank-accounting/bank-accounting.actions';
import {getCashBookTransactions} from '@app/features/bank-accounting/bank-accounting.selectors';
import {getCashBookTransactionsIsLoading} from '@app/features/bank-accounting/bank-accounting.selectors';
import {Paging} from '@app/core/models';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit, OnDestroy {

  transactions$: Observable<any[]>;
  paging$: Observable<Paging>;
  isLoading$: Observable<boolean>;
  paymentId: number;
  currency: string;
  isPayments = true;
  isBankTransactions: boolean;

  private subscription: Subscription = new Subscription();
  private selectedId: number;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute
  ) {
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((
      payments => this.isPayments = !!(payments && payments.length)
    ));
    this.subscription.add(paymentsSubscription);
    this.route.queryParams.subscribe(params => {
      this.selectedId = +params.accId;
    });
  }

  ngOnInit() {
  }

  onSelectPaymentAccount(payment) {
    if (payment && payment.id && this.paymentId !== payment.id) {
      this.paymentId = payment.id;
      this.currency = payment.currency;
      if (payment.accountType === 'bankAccount') {
        this.handleBankAccountTransactions();
      } else if (payment.accountType === 'cashBook') {
        this.handleCashbookTransactions();
      }
    }
  }

  handleBankAccountTransactions() {
    this.isBankTransactions = true;
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page: null, size: null}));
    this.transactions$ = this.store.select(getTransactionsAll);
    this.paging$ = this.store.select(getPaging);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
  }

  handleCashbookTransactions() {
    this.isBankTransactions = false;
    this.store.dispatch(BankAccountingActions.loadCashBookTransactions({cashBookId: this.paymentId}));
    this.transactions$ = this.store.select(getCashBookTransactions);
    this.isLoading$ = this.store.select(getCashBookTransactionsIsLoading);
  }

  onPaginate({page, size}) {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
