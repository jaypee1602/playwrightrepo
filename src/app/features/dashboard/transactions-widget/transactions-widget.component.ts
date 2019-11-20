import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Observable} from 'rxjs';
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
export class TransactionsWidgetComponent implements OnInit {

  transactions$: Observable<any[]>;
  isLoading$: Observable<boolean>;
  paging$: Observable<Paging>;
  paymentId: number;

  @Output() onRemoveWidget = new EventEmitter();

  constructor(
    private store: Store<State>
  ) {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.store.select(getPaymentsAll).subscribe(payments => {
      if (payments && payments.length) {
        this.paymentId = payments[0].id;
        this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page: null, size: 5}));
      }
    });

    this.transactions$ = this.store.select(getTransactionsAll);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
    this.paging$ = this.store.select(getPaging);
  }

  ngOnInit() {
  }

  onPaginate({page, size}) {
    this.store.dispatch(TransactionsActions.TransactionsLoad({paymentId: this.paymentId, page, size}));
  }

}
