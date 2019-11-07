import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '../bank-accounting.actions';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {getCashBookTransactions, getIsLoadingTransactions} from '../bank-accounting.selectors';
import {CashBook, CashBookTransaction} from '@app/core/models';
import {getCashBooksAll} from '@app/core/entities';
import {DATE_FORMATS} from '@app/constants';
import {CashBooksActions} from '@app/core/entities/cashBooks';


@Component({
  selector: 'do-cash-book-details',
  templateUrl: './cash-book-details.component.html',
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class CashBookDetailsComponent implements OnInit, OnDestroy {

  formGroup: FormGroup;
  transactions$: Observable<CashBookTransaction[]>;
  cashBooks$: Observable<CashBook[]>;
  isLoading$: Observable<boolean>;
  cashBookId: number;

  private subscription: Subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private store: Store<State>
  ) {
    this.formGroup = this.fb.group({
      bookingText: [null, Validators.required],
      amount: [null, Validators.required],
      date: [null, Validators.required]
    });
    const routeSubscription = this.route.queryParams.subscribe(params => {
      this.transactions$ = this.store.select(getCashBookTransactions);
      this.isLoading$ = this.store.select(getIsLoadingTransactions);
      if (params.id) {
        this.cashBookId = params.id;
        this.store.dispatch(actions.loadCashBookTransactions({cashBookId: this.cashBookId}));
      } else {
        this.cashBookId = null;
        this.formGroup.addControl('cashBookId', this.fb.control('', Validators.required));
        this.store.dispatch(CashBooksActions.CashBooksLoad());
        this.cashBooks$ = this.store.select(getCashBooksAll);
      }
    });
    this.subscription.add(routeSubscription);
  }

  ngOnInit() {
  }

  createTransaction() {
    this.store.dispatch(actions.createTransaction({cashBookTransaction: this.formGroup.value, cashBookId: this.cashBookId}));
  }

  onSelectCashBook(cashBookId) {
    this.cashBookId = cashBookId;
    this.store.dispatch(actions.loadCashBookTransactions({cashBookId}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
