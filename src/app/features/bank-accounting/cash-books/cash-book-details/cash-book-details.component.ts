import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { CashBook, CashBookTransaction, State } from '@app/shared/models';
import { getCashBookById, getCashBooksAll, CashBooksActions } from '@app/store/entities/cashBooks';
import { DATE_FORMATS } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getCashBookTransactions, getCashBookTransactionsIsLoading } from '@app/store/bank-accounting';
import { TranslateService } from '@ngx-translate/core';
import { CancelTransactionDialogComponent } from './cancel-transaction-dialog/cancel-transaction-dialog.component';
import * as actions from '../../../../store/bank-accounting/bank-accounting.actions';

@UntilDestroy()
@Component({
  selector: 'do-cash-book-details',
  templateUrl: './cash-book-details.component.html',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class CashBookDetailsComponent {
  formGroup: FormGroup;

  transactions$: Observable<CashBookTransaction[]>;

  cashBooks$: Observable<CashBook[]>;

  isLoading$: Observable<boolean>;

  currency: string;

  cashBookId: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private store: Store<State>,
    private dialog: MatDialog,
    private translateService: TranslateService,
  ) {
    this.formGroup = this.fb.group({
      bookingText: [null, Validators.required],
      amount: [null, Validators.required],
      valueDate: [null, Validators.required],
    });
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.transactions$ = this.store.select(getCashBookTransactions);
      this.isLoading$ = this.store.select(getCashBookTransactionsIsLoading);
      if (params.id) {
        this.handleIsId(Number(params.id));
      } else {
        this.handleNoId();
      }
    });
  }

  handleIsId(id: number): void {
    this.cashBookId = id;
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.store
      .select(getCashBookById(id))
      .pipe(untilDestroyed(this))
      .subscribe((data) => {
        this.currency = data?.currency;
      });
    this.store.dispatch(actions.loadCashBookTransactions({ cashBookId: this.cashBookId }));
  }

  handleNoId(): void {
    this.cashBookId = null;
    this.formGroup.addControl('cashBookId', this.fb.control('', Validators.required));
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.cashBooks$ = this.store.select(getCashBooksAll);
  }

  createTransaction(): void {
    const cashBookTransaction = { ...this.formGroup.value };
    const date = this.formGroup.value.valueDate;
    cashBookTransaction.valueDate = typeof date === 'string' ? date : date.format('YYYY-MM-DD');
    this.store.dispatch(
      actions.createTransaction({
        cashBookTransaction,
        cashBookId: this.cashBookId,
      }),
    );
  }

  onSelectCashBook(cashBookId: number): void {
    this.cashBookId = cashBookId;
    this.store.dispatch(CashBooksActions.CashBooksLoad());
    this.store
      .select(getCashBookById(Number(cashBookId)))
      .subscribe((data) => {
        this.currency = data.currency;
      })
      .unsubscribe();
    this.store.dispatch(actions.loadCashBookTransactions({ cashBookId }));
  }

  onCancelTransaction(transaction: CashBookTransaction): void {
    const dialogRef = this.dialog.open(CancelTransactionDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.cancelTransactionClick
      .pipe(untilDestroyed(this))
      .subscribe(({ cancelText }) => {
        const { cashBookId, valueDate, amount } = transaction;
        const cashBookTransaction = {
          valueDate,
          amount: -amount,
          bookingText: `${this.translateService.instant(
            'views.bankAccounting.cashBooks.cancellation',
          )}: ${cancelText}`,
        };
        this.store.dispatch(actions.createTransaction({ cashBookTransaction, cashBookId }));
      });
  }
}
