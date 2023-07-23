import { createAction, props } from '@ngrx/store';
import { AccountAmountsCalculation } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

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
