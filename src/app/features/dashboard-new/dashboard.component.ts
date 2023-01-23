import { Component, OnInit } from '@angular/core';
import { RefObject } from '@app/core/models';
import { RefObjectService, UtilsService } from '@app/core/services';
import { State } from '@app/core/store';
import * as MyUserActions from '@app/core/store/my-user/my-user.actions';
import * as actions from '@app/features/dashboard/dashboard.actions';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

// optional import of scroll behaviour
import { Observable } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  private refObjects: RefObject[];

  public refObjects$: Observable<RefObject[]>;

  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private utilsService: UtilsService,
  ) {}

  public ngOnInit(): void {
    this.refObjects$ = this.refObjectService.getAllRefObjects();
    this.refObjects = this.refObjectService.refObjects;
    this.batchTotalAmountAccounts(this.refObjects);
    this.store.dispatch(MyUserActions.MyUserSettingsLoad());
  }

  batchTotalAmountAccounts(refObjects: RefObject[]): void {
    if (refObjects && refObjects.length) {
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
