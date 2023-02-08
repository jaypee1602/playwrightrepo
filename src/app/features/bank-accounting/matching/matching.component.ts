import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  EntityActions,
  getFilteredMatching,
  getMatchingsAll,
  getTransactionAssignsAll,
} from '@app/core/entities';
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
import { InfoUnitSummaryService } from '@app/core/services';

enum NavBar {
  notMatched,
  matched,
  transactionAssigns,
}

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

  paymentInstancesAmount: number;

  clearSelection: Subject<void> = new Subject();

  refIdFromTransactions: number;

  refIdFromInfoUnits: number;

  infoUnits: InformationUnit[];

  transactionAssigns$: Observable<TransactionAssign[]>;

  selectedRefObject: RefObject;

  filterValue: { value: RefObject[]; name: FilterNames };

  activeNav = NavBar.notMatched;

  navBar: typeof NavBar = NavBar;

  matchingFilterDates: Date[];

  infoUnits$: Observable<InformationUnit[]>;

  selectedNotMatchedTab: string;

  constructor(
    private store: Store<State>,
    private dialogService: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private changeRef: ChangeDetectorRef,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private infoUnitSummaryService: InfoUnitSummaryService,
  ) {}

  public ngOnInit(): void {
    this.isInfoUnitsLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.paymentInstances$ = this.paymentInstanceFacadeService
      .getAllPaymentInstances()
      .pipe(map((paymentInstances) => paymentInstances.filter((paymentInstance) => paymentInstance?.paid)));
    this.matchings$ = this.store.select(getMatchingsAll);
    this.getMatchingFilter();
    this.transactionAssigns$ = this.store.select(getTransactionAssignsAll);
    this.isPaymentInstancesLoading$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.changeRef.detectChanges();
  }

  public onSelectTab($event: any) {
    this.selectedNotMatchedTab = $event;
    this.matchings$ = this.store.select(getFilteredMatching, $event);
  }

  public getMatchingFilter() {
    this.matchings$.subscribe((matching: Matching[]) => {
      this.matchingFilterDates = matching?.map((item: any) => new Date(item.created));
    });
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public onMatching(): void {
    const matchingObj = {
      paymentInstanceIds: this.paymentInstancesId,
      transactionIds: this.transactionIds,
    };

    if (this.paymentInstancesAmount !== this.transactionsAmount) {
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

  public createMatching(matchingObj: {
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
    const selectedPaymentInstances = paymentInstances.filter((item) => item.id);
    this.paymentInstancesId = selectedPaymentInstances.map((item) => item.id);
    this.paymentInstancesAmount = selectedPaymentInstances.reduce(
      (prev, next) => prev + next.currentlyUnmatchedAmount,
      0,
    );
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
    this.infoUnits$ = this.infoUnitFacadeService.getInfoUnitsByRefObject(this.selectedRefObject.id);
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

  public onDisplaySummary(paymentInstance: PaymentInstance) {
    if (paymentInstance?.informationUnitId) {
      this.infoUnitFacadeService
        .getInfoUnitById(paymentInstance?.informationUnitId)
        .pipe(untilDestroyed(this))
        .subscribe((informationUnit: InformationUnit) => {
          this.infoUnitSummaryService.openSummaryDialog(informationUnit);
        });
    }
  }
}
