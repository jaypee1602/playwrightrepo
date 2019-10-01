import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {getPaymentsAll, getTransactionsAll, getTransactionsIsLoading, getPaging} from '@app/core/entities';
import {TransactionsActions} from '@app/core/entities/transactions';
import {Paging} from '@app/core/models';

@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {

  transactions: any[];
  paging: Paging;
  isLoading$: Observable<boolean>;
  paymentId: number;
  isPayments = true;

  constructor(
    private store: Store<State>
  ) {
    this.store.select(getPaymentsAll).subscribe((
      payments => this.isPayments = !!(payments && payments.length)
    ));
  }

  ngOnInit() {
  }

  onSelectPaymentMethod(payment) {
    if (payment && payment.id) {
      if (this.paymentId !== payment.id) {
        this.paymentId = payment.id;
        this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page: null, size: null}));
        this.store.select(getTransactionsAll).subscribe( transactions => this.transactions = transactions);
        this.store.select(getPaging).subscribe( paging => this.paging = paging);
        this.isLoading$ = this.store.select(getTransactionsIsLoading);
      }
    }
  }

  onPaginate({page, size}) {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }
}
