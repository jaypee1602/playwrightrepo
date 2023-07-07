import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDifferenceAction } from '@app/constants';
import {
  Categories,
  InfoUnitStatusString,
  Matching,
  Pageable,
  PaymentInstance,
  PaymentInstanceWithInfoUnit,
  RefObject,
  TransactionAugmented,
} from '@app/core/models';
import { InfoUnitSummaryService, RefObjectService, UtilsService } from '@app/core/services';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, map, Observable } from 'rxjs';

import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { tap } from 'rxjs/operators';
import { Actions, ofType } from '@ngrx/effects';
import { EntityActions } from '@app/core/entities';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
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

  public pagination$: Observable<Pageable>;

  public selectedPaymentInstances: PaymentInstanceWithInfoUnit[];

  public selectedTransactions: TransactionAugmented[];

  public isPaymentInstancesLoading$: Observable<boolean>;

  public paymentInstances$: Observable<PaymentInstanceWithInfoUnit[]>;

  public refObjectId: number;

  public page: number;

  public size: number;

  public sortProperty: string;

  public sortDirection: string;

  readonly categories = Categories;

  constructor(
    private store: Store<State>,
    private dialogService: MatDialog,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    public utilsService: UtilsService,
    private refObjectService: RefObjectService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.onChangeRefObject();
    this.matchings$ = this.matchingFacadeService.getMatchings();
    this.pagination$ = this.paymentInstanceFacadeService.getInfoUnitsPagination();
    this.paymentInstances$ = this.paymentInstanceFacadeService.getAllPaymentInstancesWithInfoUnit();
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
    this.page = page;
    this.size = size;
    this.sortProperty = sortProperty;
    this.sortDirection = sortDirection;
    if (this.page !== undefined) {
      this.loadPaidPaymentInstancesByRefObjectId(this.refObjectId, page, size, sortProperty, sortDirection);
    }
  }

  public ngOnDestroy(): void {
    this.clearTransactions();
    this.matchingFacadeService.clearMatchings();
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        distinctUntilChanged(),
        map((refObject: RefObject) => refObject?.id),
        filter((refObjectId: number) => !!refObjectId),
        untilDestroyed(this),
      )
      .subscribe((refObjectId: number) => {
        this.refObjectId = refObjectId;
        this.loadPaidPaymentInstancesByRefObjectId(refObjectId);
      });
  }

  public loadPaidPaymentInstancesByRefObjectId(
    refObjectId: number,
    page?: number,
    size?: number,
    sortProperty?: string,
    sortDirection?: string,
  ): void {
    const { PAID, PARTIALLY_MATCHED } = InfoUnitStatusString;
    this.paymentInstanceFacadeService.loadPaymentInstancesPaginationByRefObjectId({
      refObjectId,
      status: [PAID, PARTIALLY_MATCHED],
      page,
      size,
      sortProperty,
      sortDirection,
    });
  }

  public onSelectPaymentInstances(paymentInstances: PaymentInstanceWithInfoUnit[]): void {
    this.selectedPaymentInstances = paymentInstances.filter((item) => item.id);
    this.paymentInstancesId = this.selectedPaymentInstances.map((item) => item.id);
    this.paymentInstancesAmount = this.selectedPaymentInstances.reduce(
      (prev, next) => prev + next.currentlyUnmatchedAmount,
      0,
    );
  }

  public onSelectTransactions(transactions: TransactionAugmented[]): void {
    this.selectedTransactions = transactions.filter((item) => item.id);
    this.transactionIds = transactions.map((item) => item.id);
    this.transactionsAmount = transactions.reduce((prev, next) => prev + Math.abs(next.amount), 0);
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    if (paymentInstance?.informationUnitId) {
      this.infoUnitFacadeService.loadInfoUnitById(paymentInstance?.informationUnitId);
      this.actions$
        .pipe(
          ofType(InfoUnitsActions.loadInfoUnitByIdSuccess),
          map(({ infoUnit }) => infoUnit),
          tap((infoUnit) => {
            this.infoUnitSummaryService.openSummaryDialog(infoUnit);
          }),
        )
        .subscribe();
    }
  }

  public onNotPaidPaymentInstance(id: number): void {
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
}
