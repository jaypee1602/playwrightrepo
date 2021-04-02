import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import {
  EntityActions,
  getPaging,
  getTransactionsIsLoading,
  getBankAccountIds,
  getTransactionsAll,
} from '@app/core/entities';
import { Paging, PaymentAccountObj, Transaction, PaymentAccountType, RefObject } from '@app/core/models';
import { ActivatedRoute } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss'],
})
export class TransactionsComponent {
  transactions$: Observable<Transaction[]>;

  paging$: Observable<Paging>;

  paymentId: number;

  refObject: RefObject;

  bankAccountIds: number[] = [];

  selectedPaymentValue: PaymentAccountObj | '';

  selectedRefObjectId: string;

  paramBankAccountId: number;

  isLoading$: Observable<boolean>;

  pageIndex: number;

  pageSize: number;

  @Input() isSelection: boolean;

  @Input() clearSelection: Subject<any>;

  @Output() onSelectTransactions = new EventEmitter<any>();

  constructor(private store: Store<State>, private route: ActivatedRoute) {
    this.store
      .select(getBankAccountIds)
      .pipe(untilDestroyed(this))
      .subscribe((bankAccountIds: number[]) => {
        if (bankAccountIds && bankAccountIds.length) {
          this.loadTransactions(bankAccountIds);
          this.bankAccountIds = bankAccountIds;
        }
      });
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      this.paramBankAccountId = Number(params.accId);
      if (this.paramBankAccountId) {
        this.loadTransactions([this.paramBankAccountId]);
        this.selectedPaymentValue = {
          type: PaymentAccountType.BANK_ACCOUNT,
          id: this.paramBankAccountId || null,
        };
      }
    });

    this.transactions$ = this.store.select(getTransactionsAll);
    this.paging$ = this.store.select(getPaging);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
  }

  onSelectPaymentAccount(payment) {
    if (payment) {
      this.loadTransactions([payment.id]);
      if (this.refObject) {
        this.selectedRefObjectId = this.selectedRefObjectId === null ? '' : null;
        this.refObject = null;
      }
    } else if (this.paymentId && !this.refObject) {
      this.loadTransactions(this.bankAccountIds);
    }
    this.paymentId = payment?.id;
  }

  onSelectRefObject(refObject) {
    if (refObject) {
      this.loadTransactions(refObject?.bankAccountIds);
      if (this.paymentId) {
        this.selectedPaymentValue = this.selectedPaymentValue === null ? '' : null;
        this.paymentId = null;
      }
    } else if (this.refObject && !this.paymentId) {
      this.loadTransactions(this.bankAccountIds);
    }
    this.refObject = refObject;
  }

  onPaginate({ page, size }) {
    this.pageIndex = page;
    this.pageSize = size;
    let bankAccountIds;
    if (this.paymentId) {
      bankAccountIds = [this.paymentId];
    } else if (this.refObject) {
      bankAccountIds = this.refObject.bankAccountIds;
    } else {
      bankAccountIds = this.bankAccountIds;
    }
    this.loadTransactions(bankAccountIds);
  }

  loadTransactions(bankAccountIds) {
    const page = this.pageIndex || 0;
    const size = this.pageSize || 20;
    this.store.dispatch(
      EntityActions.TransactionsActions.TransactionsLoad({
        bankAccountIds,
        page,
        size,
      }),
    );
  }
}
