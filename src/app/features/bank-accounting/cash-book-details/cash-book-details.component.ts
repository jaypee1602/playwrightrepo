import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '../bank-accounting.actions';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, MatDialog} from '@angular/material';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {getCashBookTransactions, getCashBookTransactionsIsLoading} from '../bank-accounting.selectors';
import {CashBook, CashBookTransaction} from '@app/core/models';
import {getCashBookById, getCashBooksAll} from '@app/core/entities';
import {CashBooksActions} from '@app/core/entities/cashBooks';
import {CancelTransactionDialogComponent} from './cancel-transaction-dialog/cancel-transaction-dialog.component';
import {DATE_FORMATS} from '@app/constants';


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
  currency: string;
  cashBookId: number;

  private subscription: Subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private store: Store<State>,
    private dialog: MatDialog
  ) {
    this.formGroup = this.fb.group({
      bookingText: [null, Validators.required],
      amount: [null, Validators.required],
      valueDate: [null, Validators.required]
    });
    const routeSubscription = this.route.queryParams.subscribe(params => {
      this.transactions$ = this.store.select(getCashBookTransactions);
      this.isLoading$ = this.store.select(getCashBookTransactionsIsLoading);
      if (params.id) {
        this.handleIsId(params.id);
      } else {
        this.handleNoId();
      }
    });
    this.subscription.add(routeSubscription);
  }

  ngOnInit() {
  }

  handleIsId(id) {
    this.cashBookId = id;
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    const subscription = this.store.select(getCashBookById, Number(id)).subscribe(data => {
      this.currency = data && data.currency;
    });
    subscription.unsubscribe();
    this.store.dispatch(actions.loadCashBookTransactions({cashBookId: this.cashBookId}));
  }

  handleNoId() {
    this.cashBookId = null;
    this.formGroup.addControl('cashBookId', this.fb.control('', Validators.required));
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.cashBooks$ = this.store.select(getCashBooksAll);
  }

  createTransaction() {
    const cashBookTransaction = {...this.formGroup.value};
    const date = this.formGroup.value.valueDate;
    cashBookTransaction.valueDate = typeof date === 'string' ? date : date.format('YYYY-MM-DD');
    this.store.dispatch(actions.createTransaction({cashBookTransaction, cashBookId: this.cashBookId}));
  }

  onSelectCashBook(cashBookId) {
    this.cashBookId = cashBookId;
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    const subscription = this.store.select(getCashBookById, Number(cashBookId)).subscribe(data => {
      this.currency = data && data.currency;
    });
    subscription.unsubscribe();
    this.store.dispatch(actions.loadCashBookTransactions({cashBookId}));
  }

  cancelTransaction(transaction) {
    const dialogRef = this.dialog.open(CancelTransactionDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered'
    });

    dialogRef.componentInstance.onCancelTransactionClick.subscribe(
      ({cancelText}) => {
        const {cashBookId, valueDate, amount} = transaction;
        const cashBookTransaction = {
          valueDate,
          amount: -amount,
          bookingText: `Storno: ${cancelText}`
        };
        this.store.dispatch(actions.createTransaction({cashBookTransaction, cashBookId}));
      },
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
