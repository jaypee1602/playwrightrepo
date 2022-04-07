import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  EntityActions,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
  getMatchingsAll,
  getTransactionAssignsAll,
} from '@app/core/entities';
import {
  InformationUnit,
  InfoUnitStatusNumber,
  Matching,
  RefObject,
  TransactionAssign,
  TransactionAugmented,
} from '@app/core/models';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDialogComponent } from '@app/features/bank-accounting/matching/matching-dialog/matching-dialog.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { FilterNames, MatchingDifferenceAction } from '@app/constants';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent implements OnInit {
  isInfoUnitsLoading$: Observable<boolean>;

  notMatchedInfoUnits: InformationUnit[];

  matchings$: Observable<Matching[]>;

  transactionIds: number[] = [];

  infoUnitIds: number[] = [];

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
  ) {
    this.store
      .select(getInfoUnitsAll)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        if (infoUnits.length) {
          this.infoUnits = [...infoUnits];
          this.notMatchedInfoUnits = infoUnits.filter(
            (infoUnit) =>
              InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber.TO_BE_MATCHED &&
              InfoUnitStatusNumber[infoUnit.status] <= InfoUnitStatusNumber.PARTIALLY_MATCHED,
          );
        }
      });
    this.matchings$ = store.select(getMatchingsAll);
    this.transactionAssigns$ = store.select(getTransactionAssignsAll);
  }

  ngOnInit(): void {
    this.store.dispatch(EntityActions.MatchingsActions.LoadMatchings());
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
    this.isInfoUnitsLoading$ = this.store.select(getInfoUnitsIsLoading);
    this.changeRef.detectChanges();
  }

  onMatching(): void {
    const matchingObj = {
      informationUnitIds: this.infoUnitIds,
      transactionIds: this.transactionIds,
    };
    const matchedInfoUnits = this.infoUnits?.filter((infoUnit) =>
      infoUnit?.matching?.informationUnitIds?.some(
        (id) =>
          this.infoUnitIds.includes(id) &&
          infoUnit?.matching.differenceAction === MatchingDifferenceAction.PARTIAL_PAYMENT,
      ),
    );
    if (matchedInfoUnits?.length) {
      this.updateMatching(matchingObj, matchedInfoUnits);
    } else if (this.infoUnitsAmount !== this.transactionsAmount) {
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

  createMatching(matchingObj: {
    informationUnitIds: number[];
    transactionIds: number[];
    differenceAction?;
  }): void {
    this.store.dispatch(EntityActions.MatchingsActions.CreateMatching(matchingObj));
    this.clearValues();
  }

  updateMatching(
    matchingObj: { informationUnitIds: number[]; transactionIds: number[] },
    matchedInfoUnits: InformationUnit[],
  ): void {
    this.store.dispatch(
      EntityActions.MatchingsActions.UpdateMatching({
        ...{
          ...matchingObj,
          informationUnitIds: matchingObj.informationUnitIds.filter((id) =>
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
    this.infoUnitIds = [];
    this.transactionIds = [];
  }

  onSelectTransactions(transactions: TransactionAugmented[]): void {
    // setTimeout to get rid of "expression has changed" error
    setTimeout(() => {
      this.refIdFromTransactions = transactions?.length ? transactions[0].refObjectId$ : null;
    });
    this.transactionIds = transactions.map((item) => item.id);
    this.transactionsAmount = transactions.reduce((prev, next) => prev + Math.abs(next.amount), 0);
  }

  onSelectInfoUnits(infoUnits: InformationUnit[]): void {
    // setTimeout to get rid of "expression has changed" error
    setTimeout(() => {
      this.refIdFromInfoUnits = infoUnits?.length ? infoUnits[0].refObjectId : null;
    });
    this.infoUnitIds = infoUnits.map((item) => item.id);
    this.infoUnitsAmount = infoUnits.reduce(
      (prev, next) => prev + next.accounting.currentlyUnmatchedAmount,
      0,
    );
  }

  onDeleteMatching(id: number): void {
    this.confirmDialogService
      .open('views.dialogues.deleteMatching', undefined, undefined, 'dialog-danger')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(EntityActions.MatchingsActions.DeleteMatching({ id }));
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
    this.clearValues();
  }
}
