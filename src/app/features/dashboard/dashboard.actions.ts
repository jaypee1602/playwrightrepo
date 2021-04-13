import { createAction, props } from '@ngrx/store';
import { AccountTotalsDescriptor } from '@app/core/models';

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
      amountCalculations: AccountTotalsDescriptor[];
    }[];
  }>(),
);

export const BatchTotalAmountAccountsFail = createAction(
  '[RefObjects API] Load Total Amount Accounts Fail',
  props<{ error: any }>(),
);
