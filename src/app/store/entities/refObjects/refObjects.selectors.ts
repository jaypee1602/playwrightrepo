import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState, RefObject } from '@app/shared/models';
import { RefObjectsSelectors, RefObjectsState } from './refObjects.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getRefObjectsState = createSelector(getEntityState, (state: EntityState) =>
  state?.refObjects ? state.refObjects : ({} as RefObjectsState),
);
export const getRefObjectsAll = createSelector(getRefObjectsState, RefObjectsSelectors.selectAll);
export const getRefObjectsLoading = createSelector(getRefObjectsState, (state) => state.isLoading);
export const getRefObjectsAccountsLoading = createSelector(
  getRefObjectsState,
  (state) => state.bookingAccountsLoading,
);
export const getCommonAccounts = createSelector(getRefObjectsState, (state) => state.commonAccounts);
export const getCommonAccountsLoading = createSelector(
  getRefObjectsState,
  (state) => state.commonAccountsLoading,
);
export const getTaxAccounts = createSelector(getRefObjectsState, (state) => state.taxAccounts);
export const getRefObjectById = ({ id }) =>
  createSelector(getRefObjectsAll, (refObjects) => refObjects.find((refObject) => refObject.id === id));
export const getBookingAccounts = ({ id }) =>
  createSelector(
    (state) => getRefObjectById({ id })(state),
    getCommonAccounts,
    getRefObjectsAccountsLoading,
    getCommonAccountsLoading,
    (refObject: RefObject, commonAccounts, refObjectsAccountsLoading, commonAccountsLoading) => {
      const bookingAccounts = refObject?.bookingAccounts || [];

      return refObject && commonAccounts
        ? [...bookingAccounts, ...commonAccounts].sort((a, b) => a.name.localeCompare(b.name))
        : [];
    },
  );

export const getrefObjectsWinAmounts = createSelector(getRefObjectsState, (state) =>
  state?.refObjectsAmountsCalculation.map(
    (refObjectAmountsCalculation) => refObjectAmountsCalculation?.refObjectWinAmount,
  ),
);

export const getRefObjectAmountsByType = (amountType: string) =>
  createSelector(getRefObjectsState, (state) => state?.refObjectAmountsCalculation?.[amountType]);

export const getRefObjectsAmountsCalculationLoading = createSelector(
  getRefObjectsState,
  (state) => state.refObjectAmountsCalculationLoading,
);

export const getRefObjectErningsAmountsCalculation = createSelector(
  getRefObjectsState,
  (state) => state.refObjectEarningsCalculation,
);

export const getRefObjectAssetsAmountsCalculation = createSelector(
  getRefObjectsState,
  (state) => state.refObjectAssetsAmountsCalculation,
);

export const getRefObjectErningsAmountsCalculationLoading = createSelector(
  getRefObjectsState,
  (state) => state.refObjectEarningsCalculationLoading,
);

export const getRefObjectAssetsAmountsCalculationLoading = createSelector(
  getRefObjectsState,
  (state) => state.refObjectAssetsCalculationLoading,
);
// Totals
export const getAccountsTotalsLoading = createSelector(
  getRefObjectsState,
  (state) => state.accountsTotalsLoading,
);
export const getBalanceSheetItemsLoading = createSelector(
  getRefObjectsState,
  (state) => state.balanceSheetItemsTotalsLoading,
);
export const getGuvAccountTotals = createSelector(getRefObjectsState, (state) => state.guvAccountTotals);
export const getAccountTotals = createSelector(getRefObjectsState, (state) => state.accountTotals);
export const getBalanceSheetTotals = createSelector(getRefObjectsState, (state) => state.accountCategories);
export const getBalanceSheetTotalsByRefObjectId = (refObjectId) =>
  createSelector(getBalanceSheetTotals, (accountCategories) =>
    accountCategories[refObjectId] ? accountCategories[refObjectId] : null,
  );
export const getAccountTotalsByRefObjectId = (refObjectId) =>
  createSelector(getAccountTotals, (accountTotals) => {
    return accountTotals[refObjectId] ? accountTotals[refObjectId] : null;
  });
export const getGuvAccountTotalsByRefObjectId = createSelector(getGuvAccountTotals, (guvAccountTotals, id) =>
  guvAccountTotals[id] ? guvAccountTotals[id] : null,
);
