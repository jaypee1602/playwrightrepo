import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDifferenceAction } from '@app/shared/constants';
import {
  Categories,
  InfoUnitStatusString,
  Matching,
  PaymentInstance,
  PaymentsTableFilter,
  State
} from '@app/shared/models';
import { InfoUnitFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { InfoUnitSummaryService, UtilsService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable, ValueFromArray, distinctUntilChanged, map } from 'rxjs';

import { Sort } from '@angular/material/sort';
import { ActivatedRoute, Params, Router } from '@angular/router';
import {
  BankTransaction,
  PageChangeEmit,
  PageInfo,
  PageType,
  PaymentInstanceEdge,
} from '@app/shared/grapql/graphql-types';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { EntityActions } from '@app/store/entities';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { startWith, take, tap } from 'rxjs/operators';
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

  public graphqlPayementInstancesIsLoading = false;

  readonly categories = Categories;

  public queryParams = signal<ValueFromArray<[Params]> | Params>(null);

  /**
   * Stores the shared filter properties that need to be hardcoded.
   * These properties are used across components to maintain consistent filter behavior.
   */
  private readonly hardcodedFilters: Set<string> = new Set([
    'unitId',
  ]);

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
    private actions$: Actions,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  public ngOnInit(): void {
    this.matchingFacadeService.loadMatchings();
    this.matchings$ = this.matchingFacadeService.getMatchings();

    this.route.queryParams.pipe(untilDestroyed(this), startWith(this.route.snapshot.queryParams),
      map(params => Object.fromEntries(Object.entries(params).filter(([key]) => key.startsWith('pi') || this.hardcodedFilters.has(key)))),
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr))).subscribe((params) => {
        this.queryParams.set(params);
        this.paymentInstanceGraphqlService.updatePaymentInstanceFilter(params);
        if (params?.unitId) {
          this.fetchPaymentInstances();
        }
      });
  }

  public fetchPaymentInstances(): void {
    console.log('es xo sheicvleba kacoooo? ', this.matchingMediatorService?.selectedRefObject?.accountingBeginsAtDate);
    this.paymentInstanceGraphqlService
      .getPaymentInstancesPaginationGraphql(
        this.queryParams(),
        this.matchingMediatorService?.selectedRefObject?.accountingBeginsAtDate,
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
          this.queryParams()?.piPageType,
          this.paymentInstancesData?.pageInfo?.endCursor,
        );

        if (
          !this.paymentInstancesData?.paymentInstances?.length &&
          this.paymentInstanceGraphqlService.getPreviousPageCursor()
        ) {
          this.paymentInstanceGraphqlService.clearSavedCursorState();
          this.fetchPaymentInstances();
        }
      });
  }

  public ngOnDestroy(): void {
    this.paymentInstanceGraphqlService.clearPaymentInstanceQueryRef();
    this.clearTransactions();
    this.matchingFacadeService.clearMatchings();
    this.paymentInstanceFacadeService.clearPaymentInstance();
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

  public onPaginate(pageChange: PageChangeEmit): void {
    this.navigateQueryParams({
      piCursor: pageChange.cursor,
      piPageType: pageChange.pageType,
    });
  }

  public onSortChange(sort: Sort): void {
    this.navigateQueryParams(
      {
        piActive: sort?.active,
        piDirection: sort?.direction,
      },
      true,
    );
  }

  public changeFilter($event: PaymentsTableFilter): void {
    this.navigateQueryParams($event, true);
  }

  private navigateQueryParams(params: PaymentsTableFilter, goFirstPage = false): void {
    const restCursorParams = {
      ...params,
      piCursor: null,
      piPageType: PageType.Next,
    };

    this.router.navigate([], {
      queryParams: goFirstPage ? restCursorParams : params,
      relativeTo: this.route,
      queryParamsHandling: 'merge',
    });
  }
}
