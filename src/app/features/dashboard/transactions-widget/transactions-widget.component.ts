import {Component, Input, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {TransactionsActions} from '@app/core/entities/transactions';
import {getTransactionsAll, getTransactionsIsLoading} from '@app/core/entities';
import {UtilsService} from '@app/core/services';
import {SelectionModel} from '@angular/cdk/collections';
import {MatTableDataSource} from '@angular/material';

@Component({
  selector: 'do-transactions-widget',
  templateUrl: './transactions-widget.component.html',
  styleUrls: ['./transactions-widget.component.css']
})
export class TransactionsWidgetComponent implements OnInit {

  transactions$: Observable<any[]>;
  isLoading$: Observable<boolean>;
  filterValue: string;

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
    this.filterValue = payment && payment.id;
  }

}
