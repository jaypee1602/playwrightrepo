import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {getPaymentsAll, getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
import {TransactionsActions} from '@app/core/entities/transactions';

@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {

  transactions: any[];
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
        this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId}));
        this.store.select(getTransactionsAll).subscribe(
          // TODO: remove slicing when will be real transactions data
          transactions =>  this.transactions = transactions.slice(0, 100)
        );
        this.isLoading$ = this.store.select(getTransactionsIsLoading);
      }
    }
  }
}
