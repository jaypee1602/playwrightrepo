import { Component, OnInit } from '@angular/core';
import { RefObject, State } from '@app/shared/models';
import { RefObjectService, UtilsService } from '@app/shared/services/local';
import * as actions from '@app/store/dashboard/dashboard.actions';
import * as MyUserActions from '@app/store/my-user/my-user.actions';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { firstValueFrom } from 'rxjs';
import { DashboardRefObjectService } from './dashboard-ref-object/dashboard-ref-object.service';
import { DashboardService } from './dashboard.service';
import { UsersApiService } from '@app/shared/services/api';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {

  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private dashboardRefObjectService: DashboardRefObjectService,
    private service: DashboardService,
    private utilsService: UtilsService,

  ) { }

  ngOnInit(): void {
    this.refObjects$
      .pipe(untilDestroyed(this))
      .subscribe((refObjects) => {
        this.batchTotalAmountAccounts(refObjects);
      });

     // force close add widget modal when stop editing
    this.service.editing$
        .pipe(untilDestroyed(this))
        .subscribe((editing) => {
            if (!editing) {
              this.service.addWidgets$.next(false);
            }
        });
  }

  setEditing(): void {
    this.service.editing$.next(true);
  }

  async saveWidgets() {
    this.service.editing$.next(false);
  }

  editing$ = this.service.editing$;

  refObjects$ = this.refObjectService
    .getAllRefObjects()
    .pipe(untilDestroyed(this));

  protected addWidget(): void {
    this.service.addWidgets$.next(true);
  }


  batchTotalAmountAccounts(refObjects: RefObject[]): void {
    if (refObjects?.length) {
      const refObjectIds = refObjects.map((item) => item.id);
      const startOfTheYear = this.utilsService.startOfYear();
      const startDate = this.utilsService.dateToISODate(startOfTheYear);
      this.store.dispatch(
        actions.BatchTotalAmountAccounts({
          refObjectIds,
          startDate,
          endDate: null,
          provideMonthAmounts: false,
        }),
      );
    }
  }
}
