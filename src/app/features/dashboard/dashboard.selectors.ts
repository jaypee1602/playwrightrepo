import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DashboardState } from './dashboard.reducer';

export const getDashboardState = createFeatureSelector<DashboardState>(
  'dashboard',
);

export const getCreditorsTotalAmount = createSelector(
  getDashboardState,
  (state) => {
    const totalAmountAccounts = [];
    for (const element of state.totalAmountAccounts) { // eslint-disable-line
      totalAmountAccounts.push({
        refObjectId: element.refObjectId,
        amountCalculations: element.amountCalculations.filter(
          (account) =>
            account.accountNumber >= 70001 && account.accountNumber <= 79999,
        ),
      });
    }
    return totalAmountAccounts;
  },
);

export const getDebtorsTotalAmount = createSelector(
  getDashboardState,
  (state) => {
    const totalAmountAccounts = [];
    for (const element of state.totalAmountAccounts) { // eslint-disable-line
      totalAmountAccounts.push({
        refObjectId: element.refObjectId,
        amountCalculations: element.amountCalculations.filter(
          (account) =>
            account.accountNumber >= 10001 && account.accountNumber <= 19999,
        ),
      });
    }
    return totalAmountAccounts;
  },
);
