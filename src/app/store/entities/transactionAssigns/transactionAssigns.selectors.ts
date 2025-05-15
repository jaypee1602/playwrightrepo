// --- TransactionAssigns ---
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { TransactionAssignsSelectors } from '@app/store/entities/transactionAssigns/transactionAssigns.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const transactionAssignsState = createSelector(
  getEntityState,
  (state: EntityState) => state.transactionAssigns,
);

export const getTransactionAssignsAll = createSelector(
  transactionAssignsState,
  TransactionAssignsSelectors.selectAll,
);
export const getTransactionAssignsIsLoading = createSelector(
  transactionAssignsState,
  (state) => state.isLoading,
);
export const getFilteredTransaction = (filter) =>
  createSelector(getTransactionAssignsAll, (transactionAssign) => {
    return transactionAssign.filter(
      (item) =>
        `${new Date(item.transaction.valueDate).getFullYear()}-${new Date(item.transaction.valueDate).getMonth() + 1}` ===
          filter.month &&
        item.journalEntry.refObjectId === filter.refObjectId &&
        (filter.bankAccountId ? item.transaction.accountId === filter.bankAccountId : true),
    );
  });
