import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { TransactionsSelectors } from '@app/store/entities/transactions/transactions.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getTransactionsState = createSelector(
  getEntityState,
  (state: EntityState) => state.transactions,
);

export const getTransactionsAll = createSelector(getTransactionsState, TransactionsSelectors.selectAll);
export const getTransactionsIsLoading = createSelector(getTransactionsState, (state) => state.isLoading);
export const getPaging = createSelector(getTransactionsState, (state) => state.paging);
