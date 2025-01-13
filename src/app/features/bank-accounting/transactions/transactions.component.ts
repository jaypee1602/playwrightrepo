import { Component, EventEmitter, Input, Output, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import {
  BankAccount,
  Paging,
  PaymentAccountObj,
  PaymentAccountType,
  RefObject,
  State,
  Transaction,
  TransactionAugmented,
  TransactionStatus,
} from '@app/shared/models';
import { UtilsService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { getPaymentsAll } from '@app/store/entities/payments';
import { getPaging, getTransactionsAll, getTransactionsIsLoading } from '@app/store/entities/transactions';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { SelectedRefObject } from '../matching/matching-mediator.service';
import { TransactionAssignDialogComponent } from './transaction-assign-dialog/transaction-assign-dialog.component';
import { ViewJournalEntryDialogComponent } from './view-journal-entry-dialog/view-journal-entry-dialog.component';
import { ViewMatchingDialogComponent } from './view-matching-dialog/view-matching-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss'],
})
export class TransactionsComponent implements AfterViewInit {
  transactions: TransactionAugmented[];

  paging$: Observable<Paging>;

  paymentId: number;

  refObject: RefObject;

  bankAccounts: BankAccount[] = [];

  bankAccountIds: number[] = [];

  selectedPaymentValue: PaymentAccountObj | '';

  selectedRefObjectId: string;

  paramBankAccountId: number;

  isLoading$: Observable<boolean>;

  pageIndex: number;

  pageSize: number;

  sortProperty: string;

  sortDirection: string;

  fromDate: string;

  @Input() isSelection: boolean;

  @Input() clearSelection: Subject<void>;

  @Input() refIdFromInfoUnits: number;

  @Input() isFilteredByStatus = false;

  @Input() hideRefObj = false;

  @Input() isViewMode = false;

  @Input() set selectedRefObject(selectedRefObject: RefObject) {
    this.onSelectRefObject(selectedRefObject);
  }

  @Output() selectTransactions = new EventEmitter<TransactionAugmented[]>();

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private dialogService: MatDialog,
    private utilsService: UtilsService,
    private router: Router,
  ) {}

  ngAfterViewInit(): void {
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((bankAccounts) => {
        if (bankAccounts?.length) {
          this.bankAccounts = [...bankAccounts];
          this.bankAccountIds = bankAccounts.map((item) => item.id);
          this.loadTransactions(this.bankAccountIds);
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

    this.store.select(getTransactionsAll).subscribe((transactions: Transaction[]) => {
      this.transactions = transactions.map((item) => {
        const refObjectId$ = this.bankAccounts.find((account) => account.id === item.accountId)?.refObjectId;
        return { ...item, refObjectId$ };
      });
    });
    this.paging$ = this.store.select(getPaging);
    this.isLoading$ = this.store.select(getTransactionsIsLoading);
  }

  onSelectPaymentAccount(payment: PaymentAccountObj): void {
    this.resetPaginate();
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

  onSelectRefObject(refObject: SelectedRefObject): void {
    this.resetPaginate();
    this.fromDate = refObject && !this.isViewMode ? refObject.accountingBeginsAtDate : null;
    if (refObject) {
      this.loadTransactions(refObject?.selectedbankAccountIds || refObject?.bankAccountIds);
      if (this.paymentId) {
        this.selectedPaymentValue = this.selectedPaymentValue === null ? '' : null;
        this.paymentId = null;
      }
    } else if (this.refObject && !this.paymentId) {
      this.loadTransactions(this.bankAccountIds);
    }
    this.refObject = refObject;
  }

  onPaginate({
    page,
    size,
    sortProperty,
    sortDirection,
  }: {
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }): void {
    this.pageIndex = page;
    this.pageSize = size;
    this.sortProperty = sortProperty;
    this.sortDirection = sortDirection;
    let bankAccountIds;

    this.router.navigate([], {
      queryParams: {
        sort: `${this.sortProperty},${this.sortDirection}`,
        page: this.pageIndex,
        size: this.pageSize,
      },
      relativeTo: this.route,
      queryParamsHandling: 'merge',
    });

    if (this.paymentId) {
      bankAccountIds = [this.paymentId];
    } else if (this.refObject) {
      bankAccountIds = this.refObject.bankAccountIds;
    } else {
      bankAccountIds = this.bankAccountIds;
    }
    this.loadTransactions(bankAccountIds);
  }

  loadTransactions(bankAccountIds: number | number[]): void {
    const page = this.pageIndex || 0;
    const size = this.pageSize || 20;

    this.store.dispatch(
      EntityActions.TransactionsActions.TransactionsLoad({
        bankAccountIds,
        page,
        size,
        sortProperty: this.sortProperty,
        sortDirection: this.sortDirection,
        fromDate: this.fromDate ? this.utilsService.dateToStringOfYearAndMonthAndDay(this.fromDate) : null,
        status: this.isFilteredByStatus ? TransactionStatus.SYNCHRONIZED : null,
      }),
    );
  }

  openAssignDialog(transaction: TransactionAugmented): void {
    const dialogRef = this.dialogService.open(TransactionAssignDialogComponent, {
      width: '700px',
      panelClass: 'dialog-centered',
      data: transaction,
      autoFocus: false,
    });
    dialogRef.componentInstance.createAssigning
      .pipe(untilDestroyed(this))
      .subscribe((createTransactionAssign) => {
        this.store.dispatch(
          EntityActions.TransactionAssignsActions.CreateTransactionAssign({
            createTransactionAssign,
            transactionStatus: this.isFilteredByStatus ? TransactionStatus.SYNCHRONIZED : null,
          }),
        );
        dialogRef.componentInstance.createAssigning.unsubscribe();
        return dialogRef.close();
      });
  }

  openViewMatchingDialog(transaction: TransactionAugmented): void {
    this.dialogService.open(ViewMatchingDialogComponent, {
      width: '1000px',
      panelClass: 'dialog-centered',
      data: transaction,
      autoFocus: false,
    });
  }

  openViewJournalEntryDialog(transaction: TransactionAugmented): void {
    this.dialogService.open(ViewJournalEntryDialogComponent, {
      width: '1300px',
      panelClass: 'dialog-centered',
      data: transaction,
      autoFocus: false,
    });
  }

  private resetPaginate(): void {
    this.pageIndex = 0;
    this.pageSize = 20;
  }
}
