import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {EntityActions, getInfoUnitsIsLoading, getInfoUnitsByStatusRange} from '@app/core/entities';
import {InformationUnit, RightsToStatus} from '@app/core/models';
import {routesList, TASK_STATUSES} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-task-manager',
  templateUrl: './task-manager.component.html',
  styleUrls: ['./task-manager.component.scss']
})
export class TaskManagerComponent implements OnInit {
  isLoading$: Observable<boolean>;

  routesList = routesList;
  taskStatuses = TASK_STATUSES;

  count = {
    preAscertainment: 0,
    ascertainment: 0,
    toBeApproved: 0
  };

  constructor(
    private store: Store<State>
  ) {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
    this.isLoading$ = this.store.select(getInfoUnitsIsLoading);

    this.store.select(getInfoUnitsByStatusRange, {min: 0, max: RightsToStatus.INFO_UNIT_APPROVE_PAYMENT})
      .pipe(untilDestroyed(this))
      .subscribe((infoUnits: InformationUnit[]) => {
        if (infoUnits && infoUnits.length) {
          this.count = infoUnits.reduce((acc, {status}) => {
            if (status <= 150) {
              acc.preAscertainment += 1;
            } else if (status <= 200) {
              acc.ascertainment += 1;
            } else if (status <= 600) {
              acc.toBeApproved += 1;
            }
            return acc;
          }, {
            preAscertainment: 0,
            ascertainment: 0,
            toBeApproved: 0
          });
        }
      });
  }

  ngOnInit() {
  }

}
