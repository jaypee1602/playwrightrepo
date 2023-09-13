import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState, InfoUnitStatusNumber, JournalEntry, JournalEntryStatus } from '@app/shared/models';
import { JournalEntriesSelectors } from '@app/store/entities/journalEntries/journalEntries.reducer';
import { paymentInstanceState } from '@app/store/entities/paymentInstance';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getJournalEntriesState = createSelector(
  getEntityState,
  (state: EntityState) => state.journalEntries,
);

export const getJournalEntriesAll = createSelector(getJournalEntriesState, JournalEntriesSelectors.selectAll);
export const getJournalEntriesIsLoading = createSelector(getJournalEntriesState, (state) => state.isLoading);
export const getJournalEntriesExportContainersIsLoading = createSelector(
  getJournalEntriesState,
  (state) => state.exportContainersIsLoading,
);
export const getJournalEntriesExportContainers = createSelector(
  getJournalEntriesState,
  (state) => state.exportContainers,
);
export const getJournalEntryById = (journalEntryId) =>
  createSelector(getJournalEntriesAll, (journalEntries) =>
    journalEntries.find((journalEntry) => journalEntry.id === journalEntryId),
  );
export const getIsLoadingAssignedJournalEntry = createSelector(
  getJournalEntriesState,
  (state) => state.isLoadingAssignedJournalEntry,
);
export const getJournalEntryPaging = createSelector(getJournalEntriesState, (state) => state.pageable);

export const getJournalEntryPagingByDate = (date) =>
  createSelector(getJournalEntriesState, (state) => {
    return state.groupedByDate.filter((item) => item.date === date)[0]?.pageable;
  });

export const getJournalEntryGroupedByDate = (date, dateType) =>
  createSelector(getJournalEntriesAll, (journalEntries: JournalEntry[]) => {
    return journalEntries.filter((journalEntry) => journalEntry[dateType] === date);
  });

export const getFilteredJournalEntry = ({ refObjectId, dateType, statuses, dateRange }) =>
  createSelector(
    getJournalEntriesAll,
    paymentInstanceState,
    (journalEntries: JournalEntry[], { entities }) => {
      const isJournalEntries = journalEntries.some(
        (journalEntrie) => journalEntrie?.refObjectId === refObjectId,
      );
      if (isJournalEntries) {
        return journalEntries
          .map((journalEntrie) => ({
            ...journalEntrie,
            paymentInstance: entities[journalEntrie.paymentInstanceId],
          }))
          .sort((a, b) => {
            const obj1 = new Date(b[dateType]).setHours(0, 0, 0, 0);
            const obj2 = new Date(a[dateType]).setHours(0, 0, 0, 0);
            return obj2 - obj1;
          })
          .filter((journalEntrie) =>
            journalEntrie?.paymentInstance
              ? InfoUnitStatusNumber[journalEntrie?.paymentInstance?.status] >=
                InfoUnitStatusNumber.PAYMENT_APPROVED
              : journalEntrie,
          )
          .filter((journalEntrie) =>
            statuses.review || statuses.exported || statuses.reviewed
              ? (journalEntrie.status === JournalEntryStatus.CREATED && statuses.review) ||
                (journalEntrie.status === JournalEntryStatus.APPROVED && statuses.review) ||
                (journalEntrie.status === JournalEntryStatus.PAID && statuses.review) ||
                (journalEntrie.status === JournalEntryStatus.EXPORTED && statuses.exported) ||
                (journalEntrie.status === JournalEntryStatus.REVIEWED && statuses.reviewed)
              : journalEntrie,
          )
          .reduce((groups, journalEntrie) => {
            const date = (journalEntrie[dateType] as string).slice(0, 7);
            if (!groups[date]) {
              // eslint-disable-next-line no-param-reassign
              groups[date] = [];
            }
            groups[date].push(journalEntrie);
            return groups;
          }, {});
      }
      return [];
    },
  );
