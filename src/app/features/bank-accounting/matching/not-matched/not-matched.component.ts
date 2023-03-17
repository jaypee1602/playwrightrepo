import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDifferenceAction } from '@app/constants';
import {
  InformationUnit,
  Matching,
  PaymentInstance,
  RefObject,
  TransactionAugmented,
} from '@app/core/models';
import { InfoUnitSummaryService } from '@app/core/services';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { distinctUntilChanged, filter, map, Observable, skip } from 'rxjs';

import { MatchingFacadeService } from '../matching-facade.service';
import { MatchingMediatorService } from '../matching-mediator.service';
import { NotMatchedResolver } from '../not-matched.resolver';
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

  public isPaymentInstancesLoading$: Observable<boolean>;

  public paymentInstances$: Observable<PaymentInstance[]>;

  constructor(
    private dialogService: MatDialog,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private matchingFacadeService: MatchingFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    public matchingMediatorService: MatchingMediatorService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private notMatchedResolver: NotMatchedResolver,
  ) {}

  public ngOnInit(): void {
    this.onChangeRefObject();
    this.matchings$ = this.matchingFacadeService.getMatchings();
    this.paymentInstances$ = this.paymentInstanceFacadeService.getAllPaymentInstances();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onChangeRefObject(): void {
    this.matchingMediatorService.selectedRefObject$
      .pipe(
        skip(3),
        distinctUntilChanged(),
        map((refObject: RefObject) => refObject?.id),
        filter((refObjectId: number) => !!refObjectId),
        untilDestroyed(this),
      )
      .subscribe((refObjectId: number) =>
        this.notMatchedResolver.loadPaidPaymentInstancesByRefObjectId(refObjectId),
      );
  }

  public onSelectPaymentInstances(paymentInstances: PaymentInstance[]): void {
    const selectedPaymentInstances = paymentInstances.filter((item) => item.id);
    this.paymentInstancesId = selectedPaymentInstances.map((item) => item.id);
    this.paymentInstancesAmount = selectedPaymentInstances.reduce(
      (prev, next) => prev + next.currentlyUnmatchedAmount,
      0,
    );
  }

  public onSelectTransactions(transactions: TransactionAugmented[]): void {
    this.transactionIds = transactions.map((item) => item.id);
    this.transactionsAmount = transactions.reduce((prev, next) => prev + Math.abs(next.amount), 0);
  }

  public onDisplaySummary(paymentInstance: PaymentInstance): void {
    if (paymentInstance?.informationUnitId) {
      this.infoUnitFacadeService
        .getInfoUnitById(paymentInstance?.informationUnitId)
        .pipe(untilDestroyed(this))
        .subscribe((informationUnit: InformationUnit) => {
          this.infoUnitSummaryService.openSummaryDialog(informationUnit);
        });
    }
  }

  public onNotPaidPaymentInstance(id: number): void {
    this.paymentInstanceFacadeService.notPayPaymentInstance(id);
  }

  public onMatching(matchings: Matching[]): void {
    const matchingObj = {
      paymentInstanceIds: this.paymentInstancesId,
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
    } else {
      this.createMatching(matchingObj);
    }
  }

  private createMatching(matchingObj: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    differenceAction?;
  }): void {
    this.matchingFacadeService.createMatching({
      ...matchingObj,
      refObjectId: this.matchingMediatorService?.selectedRefObject?.id,
    });
    this.clearValues();
  }

  private updateMatching(matchingObj: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    matchingId: number;
  }): void {
    this.matchingFacadeService.updateMatching({
      ...matchingObj,
      differenceAction: MatchingDifferenceAction.PARTIAL_PAYMENT,
    });
    this.clearValues();
  }

  private clearValues(): void {
    this.paymentInstancesAmount = 0;
    this.transactionsAmount = 0;
    this.paymentInstancesId = [];
    this.transactionIds = [];
    this.matchingMediatorService.clearSelection();
  }
}
