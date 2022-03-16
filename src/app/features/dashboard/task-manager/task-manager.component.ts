import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { EntityActions, getInfoUnitsIsLoading, getInfoUnitsByStatusRange } from '@app/core/entities';
import { InformationUnit, InfoUnitStatusNumber, InfoUnitStatusString } from '@app/core/models';
import { routesList, TaskStatus } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-task-manager',
  templateUrl: './task-manager.component.html',
  styleUrls: ['./task-manager.component.scss'],
})
export class TaskManagerComponent {
  isLoading$: Observable<boolean>;

  routesList = routesList;

  taskStatus = TaskStatus;

  count = {
    preAscertainment: 0,
    ascertainment: 0,
    toBeApproved: 0,
    approved: 0,
    toBeMatched: 0,
  };

  constructor(private store: Store<State>) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    this.isLoading$ = this.store.select(getInfoUnitsIsLoading);

    this.store
      .select(getInfoUnitsByStatusRange, {
        min: InfoUnitStatusString.CREATED,
        max: InfoUnitStatusString.MATCHED,
      })
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits: InformationUnit[]) => {
        if (infoUnits && infoUnits.length) {
          this.count = infoUnits.reduce(
            (acc, { status }) => {
              if (InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.PRE_ASCERTAINED) {
                acc.preAscertainment += 1;
              } else if (InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.ASCERTAINED) {
                acc.ascertainment += 1;
              } else if (InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PAYMENT_APPROVED) {
                acc.toBeApproved += 1;
              } else if (status === InfoUnitStatusString.PAYMENT_APPROVED) {
                acc.approved += 1;
              } else if (
                status === InfoUnitStatusString.TO_BE_MATCHED ||
                status === InfoUnitStatusString.PARTIALLY_MATCHED
              ) {
                acc.toBeMatched += 1;
              }
              return acc;
            },
            {
              preAscertainment: 0,
              ascertainment: 0,
              toBeApproved: 0,
              approved: 0,
              toBeMatched: 0,
            },
          );
        }
      });
  }
}
