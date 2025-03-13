import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
  BankAccount,
  PaymentAccountObj,
  PaymentAccountType,
  RefObject,
  State,
  TransactionStatus,
} from '@app/shared/models';
import { getPaymentsAll } from '@app/store/entities/payments';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { Subject, ValueFromArray } from 'rxjs';
import { TransactionGraphqlService } from '@app/shared/services/graphql/transaction.graphql.service';
import { startWith } from 'rxjs/operators';
import {
  BankTransaction,
  BankTransactionEdge,
  BankTransactionOrderBy,
  PageChangeEmit,
  PageInfo,
  TransactionQueryParams,
} from '@app/shared/grapql/graphql-types';
import { Sort } from '@angular/material/sort';
import { PageOrderMate, PageType } from '@app/shared/grapql/graphql-types/general.type.type';
import { EntityActions } from '@app/store/entities';
import { MatchingMediatorService, SelectedRefObject } from '../../matching/matching-mediator.service';
import { TransactionAssignDialogComponent } from '../transaction-assign-dialog/transaction-assign-dialog.component';
import { ViewJournalEntryDialogComponent } from '../view-journal-entry-dialog/view-journal-entry-dialog.component';
import { ViewMatchingDialogComponent } from '../view-matching-dialog/view-matching-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-transactions-container',
  templateUrl: './transactions-container.component.html',
  styleUrls: ['./transactions-container.component.scss'],
})
export class TransactionsContainerComponent implements OnInit {
  transactions: BankTransactionEdge[];

  pageInfo: PageInfo;

  paymentId: number;

  bankAccounts: BankAccount[] = [];

  selectedPaymentValue: PaymentAccountObj | '';

  selectedRefObjectId: string;

  isLoading: boolean;

  queryParams: ValueFromArray<[Params]> | Params;

  @Input() isSelection: boolean;

  @Input() clearSelection: Subject<void>;

  @Input() refIdFromInfoUnits: number;

  @Input() isFilteredByStatus = false;

  @Input() hideRefObj = false;

  @Input() isViewMode = false;

  @Input() set selectedRefObject(selectedRefObject: RefObject) {
    this.onSelectRefObject(selectedRefObject);
  }

  @Output() selectTransactions = new EventEmitter<BankTransaction[]>();

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private dialogService: MatDialog,
    private router: Router,
    private matchingMediatorService: MatchingMediatorService,
    private transactionGraphqlService: TransactionGraphqlService,
  ) {}

  ngOnInit(): void {
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((bankAccounts) => {
        this.bankAccounts = [...bankAccounts];
      });

    this.route.queryParams
      .pipe(untilDestroyed(this), startWith(this.route.snapshot.queryParams))
      .subscribe((params) => {
        this.queryParams = params;
        this.selectedRefObjectId = params?.unitId ? params?.unitId : undefined;
        this.selectedPaymentValue = {
          type: PaymentAccountType.BANK_ACCOUNT,
          id: Number(params?.accountId) || null,
        };
        this.transactions = [];
        if (this.queryParams.unitId || this.isViewMode) {
          this.loadTransactionsGraph(params);
        }
      });
  }

  loadTransactionsGraph(queryParams: TransactionQueryParams): void {
    // If any sorting parameter is invalid, remove it from the request.
    const existSorting = BankTransactionOrderBy[queryParams?.active] && PageOrderMate[queryParams?.direction];
    this.isLoading = true;
    this.transactions = [];
    const paramLoadTransactions = {
      matchingId: null,
      transactionAssignId: null,
      accountId: queryParams?.accountId,
      counterpartName: queryParams?.counterpartName,
      purpose: queryParams?.purpose,
      unitId: queryParams?.unitId,
      minValueDate: this.matchingMediatorService?.selectedRefObject?.accountingBeginsAtDate,
      orderBy: existSorting ? BankTransactionOrderBy[queryParams?.active] : undefined,
      pageContext: {
        cursor: queryParams?.cursor,
        pageType: queryParams?.pageType ? PageType[queryParams?.pageType] : undefined,
        pageOrder: existSorting ? PageOrderMate[queryParams?.direction] : undefined,
      },
    };
    if (this.isViewMode) {
      delete paramLoadTransactions.matchingId;
      delete paramLoadTransactions.transactionAssignId;
    }
    this.transactionGraphqlService
      .loadTransactions(paramLoadTransactions)
      .pipe(untilDestroyed(this))
      .subscribe((transactions) => {
        this.isLoading = false;
        this.pageInfo = transactions.pageInfo;
        this.transactions = transactions.edges.map((item) => {
          const refObjectId$ = this.bankAccounts.find(
            (account) => account.id.toString() === item.node.accountId,
          )?.refObjectId;
          return {
            ...item,
            node: {
              ...item.node,
              refObjectId$,
            },
          };
        });
      });
  }

  onSelectPaymentAccount(payment: PaymentAccountObj): void {
    // NULL is okay
    if (payment !== undefined) {
      this.navigateQueryParams(
        {
          accountId: payment ? payment?.id.toString() : null,
        },
        true,
      );
    }
  }

  onSelectRefObject(refObject: SelectedRefObject): void {
    this.matchingMediatorService.selectRefObject(refObject);
    this.navigateQueryParams(
      {
        unitId: refObject?.id.toString(),
        counterpartName: null,
        purpose: null,
      },
      true,
    );
  }

  onPaginate(pageChange: PageChangeEmit): void {
    this.navigateQueryParams({
      cursor: pageChange.cursor,
      pageType: pageChange.pageType,
    });
  }

  sortChange(sort: Sort): void {
    this.navigateQueryParams(
      {
        active: sort?.active,
        direction: sort?.direction,
      },
      true,
    );
  }

  navigateQueryParams(params: TransactionQueryParams, goFirstPage = false) {
    const restCursorParams = {
      ...params,
      cursor: null,
      pageType: PageType.Next,
    };
    this.router.navigate([], {
      queryParams: goFirstPage ? restCursorParams : params,
      relativeTo: this.route,
      queryParamsHandling: 'merge',
    });
  }

  openAssignDialog(transaction: BankTransaction): void {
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

  openViewMatchingDialog(transaction: BankTransaction): void {
    this.dialogService.open(ViewMatchingDialogComponent, {
      width: '1000px',
      panelClass: 'dialog-centered',
      data: transaction,
      autoFocus: false,
    });
  }

  openViewJournalEntryDialog(transaction: BankTransaction): void {
    this.dialogService.open(ViewJournalEntryDialogComponent, {
      width: '1300px',
      panelClass: 'dialog-centered',
      data: transaction,
      autoFocus: false,
    });
  }
}
