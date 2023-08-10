import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { PaymentsSelectors } from '@app/store/entities/payments/payments.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getPaymentsState = createSelector(getEntityState, (state: EntityState) => state.payments);

export const getBankAccountIds = createSelector(getPaymentsState, (state) => state.ids);

export const getPaymentsAll = createSelector(getPaymentsState, PaymentsSelectors.selectAll);
export const getPaymentsIsLoading = createSelector(getPaymentsState, (state) => state.isLoading);
export const getFilteredPayments = createSelector(getPaymentsAll, (bankAccounts, filters: string[]) => {
  let arrayCollector = [];
  filters.forEach((filter) => {
    arrayCollector = [
      ...arrayCollector,
      ...bankAccounts.filter((bankAccount) => bankAccount.type === filter),
    ];
  });
  return arrayCollector;
});
