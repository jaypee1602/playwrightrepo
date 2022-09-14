import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { InformationUnit, InfoUnitStatusNumber, InfoUnitStatusString } from '@app/core/models';
import { routesList, TaskStatus } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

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

  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {
    this.infoUnitFacadeService.loadInfoUnits();
    this.isLoading$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.infoUnitFacadeService
      .getInfoUnitsByStatusRange(InfoUnitStatusString.CREATED, InfoUnitStatusString.MATCHED)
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
