import { Component, Inject, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { InformationUnit, Transaction } from '@app/core/models';
import { EntityActions, getIsLoadingMatchingTransactions, getMatchingTransactions } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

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

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public transaction: Transaction,
    private store: Store<State>,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {
    this.isLoadingMatchingTransactions = store.select(getIsLoadingMatchingTransactions);
    this.matchingTransactions$ = store.select(getMatchingTransactions);

    this.isInfoUnitsLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.infoUnitFacadeService
      .getInfoUnits()
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits) => {
        this.infoUnits = [...infoUnits];
        this.getInfoUnits();
      });
  }

  ngOnInit(): void {
    this.getMatchingTransactions(this.transaction?.matching?.transactionIds);
  }

  getMatchingTransactions(transactionIds: number[]): void {
    this.store.dispatch(EntityActions.MatchingsActions.loadMatchingTransactions({ transactionIds }));
  }

  getInfoUnits(): void {
    this.filteredInfoUnits = [];
    // this.infoUnits.filter((el: InformationUnit) =>
    //   informationUnitIds.some((item: number) => item === el.id),
    // );
  }
}
