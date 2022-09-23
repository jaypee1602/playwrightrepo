import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { EntityActions, getMatchingsAll, getTransactionAssignsAll } from '@app/core/entities';
import {
  InformationUnit,
  InfoUnitStatusString,
  Matching,
  PaymentInstance,
  RefObject,
  TransactionAssign,
  TransactionAugmented,
} from '@app/core/models';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDialogComponent } from '@app/features/bank-accounting/matching/matching-dialog/matching-dialog.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { FilterNames, MatchingDifferenceAction } from '@app/constants';
import { map } from 'rxjs/operators';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit, OnDestroy {
  isInfoUnitsLoading$: Observable<boolean>;

  isPaymentInstancesLoading$: Observable<boolean>;

  notMatchedInfoUnits: InformationUnit[] = [];

  matchings$: Observable<Matching[]>;

  paymentInstances$: Observable<PaymentInstance[]>;

  transactionIds: number[] = [];

  paymentInstancesId: number[] = [];

  transactionsAmount: number;

  infoUnitsAmount: number;

  clearSelection: Subject<void> = new Subject();

  refIdFromTransactions: number;

  refIdFromInfoUnits: number;

  infoUnits: InformationUnit[];

  transactionAssigns$: Observable<TransactionAssign[]>;

  selectedRefObject: RefObject;

  filterValue: { value: RefObject[]; name: FilterNames };

  constructor(
    private store: Store<State>,
    private dialogService: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private changeRef: ChangeDetectorRef,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {}

  public ngOnInit(): void {
    this.isInfoUnitsLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.paymentInstances$ = this.paymentInstanceFacadeService
      .getAllPaymentInstances()
      .pipe(map((paymentInstances) => paymentInstances.filter((paymentInstance) => paymentInstance?.paid)));
    this.matchings$ = this.store.select(getMatchingsAll);
    this.transactionAssigns$ = this.store.select(getTransactionAssignsAll);
    this.isPaymentInstancesLoading$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.changeRef.detectChanges();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  onMatching(): void {
    const matchingObj = {
      paymentInstanceIds: this.paymentInstancesId,
      transactionIds: this.transactionIds,
    };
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

    // repeat partial matching should be refactored

    // const matchedInfoUnits = this.infoUnits?.filter((infoUnit) =>
    //   infoUnit?.matching?.informationUnitIds?.some(
    //     (id) =>
    //       this.paymentInstancesId.includes(id) &&
    //       infoUnit?.matching.differenceAction === MatchingDifferenceAction.PARTIAL_PAYMENT,
    //   ),
    // );
    // if (matchedInfoUnits?.length) {
    //   this.updateMatching(matchingObj, matchedInfoUnits);
    // } else if (this.infoUnitsAmount !== this.transactionsAmount) {
    //   const dialogRef = this.dialogService.open(MatchingDialogComponent, {
    //     width: '450px',
    //     panelClass: 'dialog-centered',
    //   });
    //   dialogRef.componentInstance.saveDifferenceAction
    //     .pipe(untilDestroyed(this))
    //     .subscribe((differenceAction) => {
    //       this.createMatching({ ...matchingObj, differenceAction });
    //       dialogRef.componentInstance.saveDifferenceAction.unsubscribe();
    //       return dialogRef.close();
    //     });
    // } else {
    //   this.createMatching(matchingObj);
    // }
  }

  createMatching(matchingObj: {
    paymentInstanceIds: number[];
    transactionIds: number[];
    differenceAction?;
  }): void {
    this.store.dispatch(
      EntityActions.MatchingsActions.CreateMatching({
        ...matchingObj,
        refObjectId: this.selectedRefObject?.id,
      }),
    );
    this.clearValues();
  }

  updateMatching(
    matchingObj: { paymentInstanceIds: number[]; transactionIds: number[] },
    matchedInfoUnits: InformationUnit[],
  ): void {
    this.store.dispatch(
      EntityActions.MatchingsActions.UpdateMatching({
        ...{
          ...matchingObj,
          informationUnitIds: matchingObj.paymentInstanceIds.filter((id) =>
            matchedInfoUnits.some((unit) => unit.id !== id),
          ),
        },
        differenceAction: MatchingDifferenceAction.PARTIAL_PAYMENT,
        matchingId: matchedInfoUnits[0].matching?.id,
      }),
    );
    this.clearValues();
  }

  clearValues(): void {
    this.clearSelection.next();
    this.paymentInstancesId = [];
    this.transactionIds = [];
  }

  onSelectTransactions(transactions: TransactionAugmented[]): void {
    this.transactionIds = transactions.map((item) => item.id);
    this.transactionsAmount = transactions.reduce((prev, next) => prev + Math.abs(next.amount), 0);
  }

  onSelectPaymentInstances(paymentInstances: PaymentInstance[]): void {
    this.paymentInstancesId = paymentInstances.map((item) => item.id);
    // this.infoUnitsAmount = infoUnits.reduce(
    //   (prev, next) => prev + next.accounting.currentlyUnmatchedAmount,
    //   0,
    // );
  }

  onDeleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.MatchingsActions.DeleteMatching({ id, refObjectId: this.selectedRefObject?.id }),
          );
        }
      });
  }

  onDeleteTransactionAssign(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteTransactionAssign', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(EntityActions.TransactionAssignsActions.DeleteTransactionAssign({ id }));
        }
      });
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.filterValue = refObject ? { value: [refObject], name: FilterNames.refObjectId } : null;
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(
      this.selectedRefObject?.id,
      InfoUnitStatusString.PAID,
    );
    this.refIdFromInfoUnits = this.selectedRefObject?.id;
    this.clearValues();
  }

  public onNotPaidPaymentInstance(id: number): void {
    this.paymentInstanceFacadeService.notPayPaymentInstance(id);
  }
}
