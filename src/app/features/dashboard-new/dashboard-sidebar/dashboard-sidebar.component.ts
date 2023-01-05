import { Component, OnInit } from '@angular/core';
import { routesList, TaskStatus } from '@app/constants';
import { InfoUnitStatusString, InformationUnit, InfoUnitStatusNumber } from '@app/core/models';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';

// optional import of scroll behaviour
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-dashboard-sidebar',
  templateUrl: './dashboard-sidebar.component.html',
  styleUrls: ['./dashboard-sidebar.component.scss'],
})
export class DashboardSidebarComponent implements OnInit {
  public count = {
    preAscertainment: 0,
    ascertainment: 0,
    toBeApproved: 0,
    approved: 0,
    toBeMatched: 0,
  };

  public routesList = routesList;

  public taskStatus = TaskStatus;

  constructor(private infoUnitFacadeService: InfoUnitFacadeService) {}

  ngOnInit(): void {
    this.infoUnitFacadeService.loadInfoUnits();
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
