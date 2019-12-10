import {Component, EventEmitter, OnDestroy, OnInit, Output} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {TransactionsActions} from '@app/core/entities/transactions';
import {getPaging, getPaymentsAll, getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
import {PaymentsActions} from '@app/core/entities/payments';
import {Paging} from '@app/core/models';

@Component({
  selector: 'do-transactions-widget',
  templateUrl: './transactions-widget.component.html'
})
export class TransactionsWidgetComponent implements OnInit, OnDestroy {

  transactions$: Observable<any[]>;
  isLoading$: Observable<boolean>;
  paging$: Observable<Paging>;
  paymentId: number;

  private subscription: Subscription = new Subscription();

  @Output() onRemoveWidget = new EventEmitter();

  constructor(
    private store: Store<State>
  ) {
    this.transactions$ = this.store.select(getTransactionsAll);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
    this.paging$ = this.store.select(getPaging);
  }

  ngOnInit() {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe(payments => {
      if (payments && payments.length) {
        this.paymentId = payments[0].id;
        this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page: null, size: 5}));
      }
    });
    this.subscription.add(paymentsSubscription);
  }

  onPaginate({page, size}) {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
