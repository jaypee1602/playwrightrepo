import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { InformationUnit, Matching, Transaction } from '@app/core/models';
import { MATCHING_DIFFERENCE_I18N_NAME } from '@app/constants';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { EntityActions, getIsLoadingMatchingTransactions, getMatchingTransactions } from '@app/core/entities';

@Component({
  selector: 'do-matchings-grid',
  templateUrl: './matchings-grid.component.html',
  styleUrls: ['./matchings-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class MatchingsGridComponent {
  dataSource: MatTableDataSource<Matching>;

  matchingDifferenceName = MATCHING_DIFFERENCE_I18N_NAME;

  expandedElement: Matching | null;

  filteredInfoUnits: InformationUnit[];

  displayedColumns = [
    'date',
    'differenceAction',
    'correctedDifference',
    'informationUnitIds',
    'transactionIds',
    'expandColumn',
    'deleteColumn',
  ];

  matchingTransactions$: Observable<Transaction[]>;

  isLoadingMatchingTransactions$: Observable<boolean>;

  constructor(private store: Store<State>) {
    this.isLoadingMatchingTransactions$ = store.select(getIsLoadingMatchingTransactions);
    this.matchingTransactions$ = store.select(getMatchingTransactions);
  }

  @Input() set matchings(matchings: Matching[]) {
    if (matchings) {
      this.initTable(matchings);
    }
  }

  @Input() infoUnits: InformationUnit[];

  @Output() deleteMatching = new EventEmitter<Matching>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(matchings: Matching[]): void {
    this.dataSource = new MatTableDataSource<Matching>(matchings);
    this.dataSource.sort = this.sort;
  }

  openDetails(matching: Matching): void {
    if (this.expandedElement === matching) {
      this.expandedElement = null;
    } else {
      this.expandedElement = matching;
      this.getData(matching);
    }
  }

  getData(matching: Matching): void {
    const { informationUnitIds, transactionIds } = matching;
    this.filteredInfoUnits = this.infoUnits.filter((el: InformationUnit) =>
      informationUnitIds.some((item: number) => item === el.id),
    );
    this.store.dispatch(EntityActions.MatchingsActions.loadMatchingTransactions({ transactionIds }));
  }
}
