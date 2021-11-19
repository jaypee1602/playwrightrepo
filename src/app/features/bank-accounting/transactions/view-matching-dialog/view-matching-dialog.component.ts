import { Component, Inject, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { InformationUnit, Transaction } from '@app/core/models';
import {
  EntityActions,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
  getIsLoadingMatchingTransactions,
  getMatchingTransactions,
} from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-view-matching-dialog',
  templateUrl: './view-matching-dialog.component.html',
})
export class ViewMatchingDialogComponent implements OnInit {
  isInfoUnitsLoading$: Observable<boolean>;

  isLoadingMatchingTransactions: Observable<boolean>;

  infoUnits: InformationUnit[];

  filteredInfoUnits: InformationUnit[];

  matchingTransactions$: Observable<Transaction[]>;

  constructor(@Inject(MAT_DIALOG_DATA) public transaction: Transaction, private store: Store<State>) {
    this.isLoadingMatchingTransactions = store.select(getIsLoadingMatchingTransactions);
    this.matchingTransactions$ = store.select(getMatchingTransactions);

    this.isInfoUnitsLoading$ = store.select(getInfoUnitsIsLoading);
    store
      .select(getInfoUnitsAll)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.infoUnits = [...infoUnits];
        this.getInfoUnits(this.transaction?.matching?.informationUnitIds);
      });
  }

  ngOnInit(): void {
    this.getMatchingTransactions(this.transaction?.matching?.transactionIds);
  }

  getMatchingTransactions(transactionIds: number[]): void {
    this.store.dispatch(EntityActions.MatchingsActions.loadMatchingTransactions({ transactionIds }));
  }

  getInfoUnits(informationUnitIds: number[]): void {
    this.filteredInfoUnits = this.infoUnits.filter((el: InformationUnit) =>
      informationUnitIds.some((item: number) => item === el.id),
    );
  }
}
