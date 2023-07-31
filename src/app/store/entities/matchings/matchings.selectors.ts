import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { MatchingsSelectors } from '@app/store/entities/matchings/matchings.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const matchingsState = createSelector(getEntityState, (state: EntityState) => state.matchings);

export const getMatchingsAll = createSelector(matchingsState, MatchingsSelectors.selectAll);

export const getFilteredMatching = createSelector(
  getMatchingsAll,
  (matchings, filters: { month: string; accountId: number; refObjectId: number }) => {
    const { month, accountId, refObjectId } = filters;

    return matchings
      .filter(
        (item) =>
          `${new Date(item.created).getFullYear()}-${new Date(item.created).getMonth() + 1}` === month,
      )
      .map((matching) => ({
        ...matching,
        accountId: matching?.transactions?.[0]?.accountId,
        refObjectId: matching?.paymentInstances?.[0]?.journalEntries?.[0]?.refObjectId,
      }))
      .filter((matching) => (refObjectId ? matching?.refObjectId === refObjectId : matching))
      .filter((matching) => (accountId ? matching?.accountId === accountId : matching))
      .filter((matching) => matching?.paymentInstances?.[0])
      .map((matching) => ({
        ...matching,
        transactions:
          matching?.paymentInstances?.length > matching?.transactions?.length
            ? [
                ...matching.transactions,

                ...[...new Array(matching.paymentInstances.length - matching.transactions.length)].map(
                  () => ({}),
                ),
              ]
            : matching?.transactions,
      }));
  },
);
export const getMatchingsIsLoading = createSelector(matchingsState, (state) => state.isLoading);
export const getMatchingTransactions = createSelector(matchingsState, (state) => state.matchingTransactions);
export const getIsLoadingMatchingTransactions = createSelector(
  matchingsState,
  (state) => state.isLoadingMatchingTransactions,
);
