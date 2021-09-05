import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Matching } from '@app/core/models';
import { MATCHING_DIFFERENCE_I18N_NAME } from '@app/constants';

@Component({
  selector: 'do-matchings-grid',
  templateUrl: './matchings-grid.component.html',
})
export class MatchingsGridComponent {
  dataSource: MatTableDataSource<Matching>;

  matchingDifferenceName = MATCHING_DIFFERENCE_I18N_NAME;

  displayedColumns = [
    'date',
    'differenceAction',
    'correctedDifference',
    'informationUnitIds',
    'journalEntryIds',
    'transactionIds',
    'deleteColumn',
  ];

  @Input() set matchings(matchings: Matching[]) {
    if (matchings) {
      this.initTable(matchings);
    }
  }

  @Output() deleteMatching = new EventEmitter<Matching>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(matchings: Matching[]): void {
    this.dataSource = new MatTableDataSource<Matching>(matchings);
    this.dataSource.sort = this.sort;
  }
}
