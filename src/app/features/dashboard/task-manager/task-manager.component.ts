import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import {
  EntityActions,
  getInfoUnitsIsLoading,
  getInfoUnitsByStatusRange,
} from '@app/core/entities';
import { InformationUnit, InfoUnitStatus } from '@app/core/models';
import { routesList, TASK_STATUSES } from '@app/constants';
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

  taskStatuses = TASK_STATUSES;

  count = {
    preAscertainment: 0,
    ascertainment: 0,
    toBeApproved: 0,
  };

  constructor(private store: Store<State>) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    this.isLoading$ = this.store.select(getInfoUnitsIsLoading);

    this.store
      .select(getInfoUnitsByStatusRange, {
        min: InfoUnitStatus.CREATED,
        max: InfoUnitStatus.PAYMENT_APPROVED,
      })
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits: InformationUnit[]) => {
        if (infoUnits && infoUnits.length) {
          this.count = infoUnits.reduce(
            (acc, { status }) => {
              if (status <= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
                acc.preAscertainment += 1;
              } else if (status <= InfoUnitStatus.ASCERTAINED) {
                acc.ascertainment += 1;
              } else if (status <= InfoUnitStatus.PAID) {
                acc.toBeApproved += 1;
              }
              return acc;
            },
            {
              preAscertainment: 0,
              ascertainment: 0,
              toBeApproved: 0,
            },
          );
        }
      });
  }
}
