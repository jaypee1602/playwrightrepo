import {createFeatureSelector, createSelector} from '@ngrx/store';
import {DashboardState} from './dashboard.reducer';

export const getDashboardState = createFeatureSelector<DashboardState>(
  'dashboard'
);

export const getInfoUnitsIsLoading = createSelector(
  getDashboardState,
  state => state.isLoadingInfoUnits
);

export const getInfoUnits = createSelector(
  getDashboardState,
  state => state.infoUnits
);

export const getTotalAmountAccounts = createSelector(
  getDashboardState,
  state => state.totalAmountAccounts
);

export const getCreditorsTotalAmount = createSelector(
  getDashboardState,
  state => {
    const totalAmountAccounts = [];
    for (const element of state.totalAmountAccounts) {
      totalAmountAccounts.push({
        refObjectId: element.refObjectId,
        amountCalculations: element.amountCalculations.filter(account => account.accountNumber >= 10000 && account.accountNumber <= 19999)
      });
    }
    return totalAmountAccounts;
  }
);

export const getDebtorsTotalAmount = createSelector(
  getDashboardState,
  state => {
    const totalAmountAccounts = [];
    for (const element of state.totalAmountAccounts) {
      totalAmountAccounts.push({
        refObjectId: element.refObjectId,
        amountCalculations: element.amountCalculations.filter(account => account.accountNumber >= 70000 && account.accountNumber <= 79999)
      });
    }
    return totalAmountAccounts;
  }
);
