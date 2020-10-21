import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPaging, getPaymentsAll, EntityActions} from '@app/core/entities';
import {PaymentsService} from '@app/core/services';
import {Paging, Transaction} from '@app/core/models';

@Component({
  selector: 'do-transactions-widget',
  templateUrl: './transactions-widget.component.html'
})
export class TransactionsWidgetComponent implements OnInit, OnDestroy {

  transactions: Transaction[] = [];
  isLoading = false;
  isPayments = true;
  paging$: Observable<Paging>;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private paymentsService: PaymentsService
  ) {
    this.paging$ = this.store.select(getPaging);
  }

  ngOnInit() {
    this.store.dispatch(EntityActions.PaymentsActions.PaymentsLoad());
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe(payments => {
      if (payments && payments.length) {
        this.getTransactions(payments);
        this.isPayments = !!payments;
      }
    });
    this.subscription.add(paymentsSubscription);
  }

  getTransactions(payments) {
    this.isLoading = true;
    const paymentIds = payments.map(payment => payment.id);
    const transactionsSubscription = this.paymentsService.getTransactions(paymentIds).subscribe(
      (data: any) => {
        this.isLoading = false;
        const transactionsArrays = data.map(item => item.transactions);
        if (transactionsArrays && transactionsArrays.length) {
          this.transactions = [].concat.apply([], transactionsArrays);
          this.store.dispatch(EntityActions.TransactionsActions.TransactionsLoadSuccess({transactions: this.transactions, paging: null}));
        }
      },
      () =>  this.isLoading = false
    );
    this.subscription.add(transactionsSubscription);
  }

  onPaginate({page, size}) {
    // this.store.dispatch(EntityActions.TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
