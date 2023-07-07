import { Injectable } from '@angular/core';
import { DashboardSidebarWidgetInfo } from '@app/core/models/dashboard.model';
import { RefObjectsApiService } from '@app/core/services';
import { DashboardApiService } from '@app/core/services/api/dashboard.api.service';
import { State } from '@app/core/store';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import * as actions from './dashboard.actions';

@Injectable()
export class DashboardEffects {
  getBatchTotalAmountAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.BatchTotalAmountAccounts),
      switchMap(({ refObjectIds, startDate, endDate, provideMonthAmounts }) =>
        this.refObjectsApiService
          .getBatchTotalAmountAccounts(refObjectIds, startDate, endDate, provideMonthAmounts)
          .pipe(
            map((totalAmountAccounts) => actions.BatchTotalAmountAccountsSuccess({ totalAmountAccounts })),
            catchError((error) => of(actions.BatchTotalAmountAccountsFail({ error }))),
          ),
      ),
    ),
  );

  fetchDashboardSidebarInfo$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.FetchDashboardSidebarInfo),
      switchMap(() =>
        this.dashboardApiService.getDashboardSidebarData().pipe(
          map((dashboardSidebarInfo: DashboardSidebarWidgetInfo) =>
            actions.FetchDashboardSidebarInfoSuccess({ dashboardSidebarInfo }),
          ),
          catchError((error) => of(actions.FetchDashboardSidebarInfoFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private refObjectsApiService: RefObjectsApiService,
    private dashboardApiService: DashboardApiService,
  ) {}
}
