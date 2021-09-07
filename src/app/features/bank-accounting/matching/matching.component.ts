import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable, Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  EntityActions,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
  getTransactionsAll,
} from '@app/core/entities';
import { InformationUnit, InfoUnitMatchingStatus, Transaction, TransactionAugmented } from '@app/core/models';
import { MatDialog } from '@angular/material/dialog';
import { MatchingDialogComponent } from '@app/features/bank-accounting/matching/matching-dialog/matching-dialog.component';
import * as actions from '../bank-accounting.actions';

@UntilDestroy()
@Component({
  selector: 'do-matching',
  templateUrl: './matching.component.html',
  styleUrls: ['./matching.component.scss'],
})
export class MatchingComponent {
  isInfoUnitsLoading$: Observable<boolean>;

  notMatchedInfoUnits: InformationUnit[];

  matchedInfoUnits: InformationUnit[];

  transactionIds: number[] = [];

  infoUnitIds: number[] = [];

  transactionsAmount: number;

  infoUnitsAmount: number;

  transactions: Transaction[];

  intoUnitTransactions: Transaction[];

  clearSelection: Subject<void> = new Subject();

  refIdFromTransactions: number;

  refIdFromInfoUnits: number;

  constructor(private store: Store<State>, private dialogService: MatDialog) {
    this.isInfoUnitsLoading$ = store.select(getInfoUnitsIsLoading);
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    this.store
      .select(getInfoUnitsAll)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        if (infoUnits.length) {
          this.notMatchedInfoUnits = infoUnits.filter(
            (infoUnit) =>
              infoUnit.status >= InfoUnitMatchingStatus.TO_BE_MATCHED &&
              infoUnit.status <= InfoUnitMatchingStatus.PARTIALLY_MATCHED,
          );
          this.matchedInfoUnits = infoUnits.filter(
            (infoUnit) => infoUnit.status === InfoUnitMatchingStatus.MATCHED,
          );
        }
      });
    this.store
      .select(getTransactionsAll)
      .pipe(untilDestroyed(this))
      .subscribe((transactions) => {
        this.transactions = transactions;
      });
  }

  createMatching(): void {
    const matchingObj = {
      informationUnitIds: this.infoUnitIds,
      transactionIds: this.transactionIds,
    };

    if (this.infoUnitsAmount !== this.transactionsAmount) {
      const dialogRef = this.dialogService.open(MatchingDialogComponent, {
        width: '450px',
        panelClass: 'dialog-centered',
      });
      dialogRef.componentInstance.saveDifferenceAction
        .pipe(untilDestroyed(this))
        .subscribe((differenceAction) => {
          this.store.dispatch(actions.createMatching({ ...matchingObj, differenceAction }));
          this.clearValues();
          dialogRef.componentInstance.saveDifferenceAction.unsubscribe();
          return dialogRef.close();
        });
    } else {
      this.store.dispatch(actions.createMatching(matchingObj));
      this.clearValues();
    }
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
    this.infoUnitsAmount = infoUnits.reduce((prev, next) => prev + next.accounting.totalAmount, 0);
  }

  selectMatchedInfoUnit(infoUnit: InformationUnit): void {
    const transactionIdsArrays = infoUnit.matchings.map((item) => item.transactionIds);
    const transactionIds = [...transactionIdsArrays] as unknown as Array<number>;
    this.intoUnitTransactions = this.transactions.filter((item) => transactionIds.includes(item.id));
  }
}
