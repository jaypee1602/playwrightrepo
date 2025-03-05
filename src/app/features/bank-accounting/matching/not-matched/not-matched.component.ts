import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDifferenceAction } from '@app/shared/constants';
import {
  Categories,
  InfoUnitStatusString,
  Matching,
  PaymentInstance,
  PaymentsTableFilter,
  RefObject,
  State,
} from '@app/shared/models';
import { InfoUnitFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { InfoUnitSummaryService, RefObjectService, UtilsService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, distinctUntilChanged, filter, map } from 'rxjs';

import {
  BankTransaction,
  PageChangeEmit,
  PageInfo,
  PaymentInstanceEdge,
} from '@app/shared/grapql/graphql-types';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { EntityActions } from '@app/store/entities';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { take, tap } from 'rxjs/operators';
import { Sort } from '@angular/material/sort';
import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService } from '../matching-mediator.service';
import { MatchingDialogComponent } from './matching-dialog/matching-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-not-matched',
  templateUrl: './not-matched.component.html',
  styleUrls: ['./not-matched.component.scss'],
})
export class NotMatchedComponent implements OnInit, OnDestroy {
  public transactionsAmount: number;

  public transactionIds: number[] = [];

  public paymentInstancesAmount: number;

  public paymentInstancesId: number[] = [];

  public matchings$: Observable<Matching[]>;

  public selectedPaymentInstances: PaymentInstance[];

  public selectedTransactions: BankTransaction[];

  public isPaymentInstancesLoading$: Observable<boolean>;

  public paymentInstancesData: { paymentInstances: PaymentInstance[]; pageInfo: PageInfo };

  public refObjectId: number;

  public graphqlPayementInstancesIsLoading = false;

  readonly categories = Categories;

  private sortData: Sort;

  private paymentFilters: PaymentsTableFilter;

  constructor(
    private store: Store<State>,
    private dialogService: MatDialog,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    public utilsService: UtilsService,
    private refObjectService: RefObjectService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.onChangeRefObject();
    this.matchingFacadeService.loadMatchings();
    this.matchings$ = this.matchingFacadeService.getMatchings();
    this.fetchPaymentInstances();
  }

  public fetchPaymentInstances(
    pagingInfo?: PageChangeEmit,
    refObjectId = this.refObjectId,
    minDueDate = this.matchingMediatorService?.selectedRefObject?.accountingBeginsAtDate,
  ): void {
    let pageInfo = pagingInfo;
    this.paymentInstanceGraphqlService
      .getPaymentInstancesPaginationGraphql(
        refObjectId,
        pagingInfo?.cursor,
        pagingInfo?.pageType,
        this.sortData,
        this.paymentFilters,
        minDueDate,
      )
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe(({ data, loading }) => {
        this.graphqlPayementInstancesIsLoading = loading;
        this.paymentInstancesData = {
          paymentInstances: data?.paymentInstances?.edges?.map((edge: PaymentInstanceEdge) => edge.node),
          pageInfo: data?.paymentInstances?.pageInfo,
        };

        if (!this.paymentInstancesData?.pageInfo) {
          return;
        }

        this.paymentInstanceGraphqlService.processCursorState(
          pageInfo?.pageType,
          this.paymentInstancesData?.pageInfo?.endCursor,
        );

        if (
          !this.paymentInstancesData?.paymentInstances?.length &&
          this.paymentInstanceGraphqlService.getPreviousPageCursor()
        ) {
          this.paymentInstanceGraphqlService.clearSavedCursorState();
          this.fetchPaymentInstances();
        }

        pageInfo = null;
      });
  }

  public ngOnDestroy(): void {
    this.paymentInstanceGraphqlService.clearPaymentInstanceQueryRef();
    this.clearTransactions();
    this.matchingFacadeService.clearMatchings();
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        distinctUntilChanged(),
        filter((refObject: RefObject) => !!refObject?.id),
        untilDestroyed(this),
      )
      .subscribe((refObject: RefObject) => {
        if (this.refObjectId !== refObject?.id) {
          this.fetchPaymentInstances(null, refObject?.id, refObject?.accountingBeginsAtDate);
        }
        this.refObjectId = refObject?.id;
      });
  }

  public onSelectPaymentInstances(paymentInstances: PaymentInstance[]): void {
    this.selectedPaymentInstances = paymentInstances.filter((item) => item.id);
    this.paymentInstancesId = this.selectedPaymentInstances.map((item) => Number(item.id));
    this.paymentInstancesAmount = this.selectedPaymentInstances.reduce(
      (prev, next) => prev + next.financialAccounting.unmatchedAmount,
      0,
    );
  }

  public onSelectTransactions(transactions: BankTransaction[]): void {
    this.selectedTransactions = transactions.filter((item) => item.id);
    this.transactionIds = transactions.map((item) => Number(item.id));
    this.transactionsAmount = transactions.reduce((prev, next) => prev + Math.abs(next.amount), 0);
  }

  public onDisplaySummary(documentId: string): void {
    if (documentId) {
      this.infoUnitFacadeService.loadInfoUnitById(documentId);
      this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(+documentId);
      this.actions$
        .pipe(
          untilDestroyed(this),
          take(1),
          ofType(InfoUnitsActions.loadInfoUnitByIdSuccess),
          map(({ infoUnit }) => infoUnit),
          tap((infoUnit) => {
            this.infoUnitSummaryService.openSummaryDialog(infoUnit);
          }),
        )
        .subscribe();
    }
  }

  public onNotPaidPaymentInstance(id: number | string): void {
    this.paymentInstanceFacadeService.notPayPaymentInstance(id);
  }

  public onMatching(matchings: Matching[]): void {
    const matchingObj = {
      paymentInstances: this.selectedPaymentInstances,
      transactionIds: this.transactionIds,
    };

    const matchingId = matchings?.find((matching) =>
      matching?.paymentInstanceIds?.some((paymentInstanceId) =>
        this.paymentInstancesId?.includes(paymentInstanceId),
      ),
    )?.id;

    if (matchingId) {
      this.updateMatching({ ...matchingObj, matchingId });
    } else if (this.paymentInstancesAmount !== this.transactionsAmount) {
      this.createDifferenceMatching({ ...matchingObj });
    } else {
      this.createMatching(matchingObj);
    }
  }

  private createMatching(matchingObj: {
    paymentInstances: PaymentInstance[];
    transactionIds: number[];
    differenceAction?;
  }): void {
    const { paymentInstances, ...matching } = matchingObj;
    const { selectedRefObject } = this.matchingMediatorService;
    this.matchingFacadeService.createMatching({
      ...matching,
      paymentInstanceIds: paymentInstances.map((paymentInstance) => paymentInstance?.id),
      refObjectId: selectedRefObject?.id,
      bankAccountIds: selectedRefObject?.selectedbankAccountIds || selectedRefObject.bankAccountIds,
    });
    this.clearValues();
  }

  private updateMatching(matchingObj: {
    paymentInstances: PaymentInstance[];
    transactionIds: number[];
    matchingId: number;
  }): void {
    const { paymentInstances, ...matching } = matchingObj;
    const { selectedRefObject } = this.matchingMediatorService;
    this.matchingFacadeService.updateMatching({
      ...matching,
      paymentInstanceIds: paymentInstances
        .filter((paymentInstance) => paymentInstance.status !== InfoUnitStatusString.PARTIALLY_MATCHED)
        .map((paymentInstance) => paymentInstance?.id),
      differenceAction: MatchingDifferenceAction.PARTIAL_PAYMENT,
      bankAccountIds: selectedRefObject?.selectedbankAccountIds || selectedRefObject.bankAccountIds,
    });
    this.clearValues();
  }

  private createDifferenceMatching(matchingObj: {
    paymentInstances: PaymentInstance[];
    transactionIds: number[];
  }): void {
    const dialogRef = this.dialogService.open(MatchingDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });
    dialogRef.componentInstance.saveDifferenceAction
      .pipe(untilDestroyed(this))
      .subscribe((differenceAction) => {
        this.createMatching({ ...matchingObj, differenceAction });
        dialogRef.componentInstance.saveDifferenceAction.unsubscribe();
        return dialogRef.close();
      });
  }

  private clearValues(): void {
    this.paymentInstancesAmount = 0;
    this.transactionsAmount = 0;
    this.paymentInstancesId = [];
    this.transactionIds = [];
    this.selectedPaymentInstances = null;
    this.matchingMediatorService.clearSelection();
  }

  private clearTransactions(): void {
    this.store.dispatch(EntityActions.TransactionsActions.ClearTransactionsState());
  }

  onSortChange($event: Sort) {
    this.sortData = $event;
    this.paymentInstanceGraphqlService.updateSortData($event);
    this.fetchPaymentInstances();
  }

  changeFilter($event: PaymentsTableFilter) {
    this.paymentFilters = $event;
    this.paymentInstanceGraphqlService.updatePaymentInstanceFilter($event);
    this.fetchPaymentInstances();
  }
}
