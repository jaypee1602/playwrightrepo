import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
import {Observable} from 'rxjs';
import {TransactionsActions} from '@app/core/entities/transactions';

@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {

  transactions$: Observable<any[]>;
  isLoading$: Observable<boolean>;
  filterValue;

  constructor(
    private store: Store<State>
  ) {
    this.store.dispatch(TransactionsActions.TransactionsLoad());
    this.transactions$ = this.store.select(getTransactionsAll);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
  }


  ngOnInit() {
  }

  onSelectPaymentMethod(payment) {
    console.log('payment', payment);
    this.filterValue = payment && payment.id.toString();
  }

}
