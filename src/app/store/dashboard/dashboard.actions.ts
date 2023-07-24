import { HttpErrorResponse } from '@angular/common/http';
import { AccountAmountsCalculation } from '@app/shared/models';
import { DashboardSidebarWidgetInfo } from '@app/shared/models/dashboard.model';
import { createAction, props } from '@ngrx/store';

export const BatchTotalAmountAccounts = createAction(
  '[RefObjects API] Load Total Amount Accounts',
  props<{
    refObjectIds: number[];
    startDate: string;
    endDate: string;
    provideMonthAmounts: boolean;
  }>(),
);

export const BatchTotalAmountAccountsSuccess = createAction(
  '[RefObjects API] Load Total Amount Accounts Success',
  props<{
    totalAmountAccounts: {
      refObjectId: number;
      accountAmountsCalculation: AccountAmountsCalculation;
    }[];
  }>(),
);

export const BatchTotalAmountAccountsFail = createAction(
  '[RefObjects API] Load Total Amount Accounts Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const FetchDashboardSidebarInfo = createAction('[Dashboard API] Fetch Dashboard Sidebar Info');

export const FetchDashboardSidebarInfoSuccess = createAction(
  '[Dashboard API] Fetch Dashboard Sidebar Info Success',
  props<{
    dashboardSidebarInfo: DashboardSidebarWidgetInfo;
  }>(),
);

export const FetchDashboardSidebarInfoFail = createAction(
  '[Dashboard API] Fetch Dashboard Sidebar Info Fail',
  props<{ error: HttpErrorResponse }>(),
);
