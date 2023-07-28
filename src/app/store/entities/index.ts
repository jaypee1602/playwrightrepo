import { createSelector, createFeatureSelector, combineReducers, Action } from '@ngrx/store';
import {
  InfoUnitStatusNumber,
  JournalEntry,
  JournalEntryStatus,
  PartnerType,
  PaymentInstance,
  PaymentInstanceTypes,
  PaymentInstanceWithInfoUnit,
  RefObject,
} from '@app/shared/models';
import {
  CategoriesActions,
  CategoriesReducer,
  CategoriesState,
  CategoriesEffects,
  CategoriesSelectors,
} from './categories';
import {
  RefObjActions,
  RefObjectsReducer,
  RefObjectsState,
  RefObjEffects,
  RefObjectsSelectors,
} from './refObjects';
import {
  InfoUnitsActions,
  InfoUnitsReducer,
  InfoUnitsState,
  InfoUnitsEffects,
  InfoUnitsSelectors,
} from './infoUnits';
import {
  PartnersActions,
  PartnersReducer,
  PartnersState,
  PartnersEffects,
  PartnersSelectors,
} from './partners';
import { UsersActions, UsersReducer, UsersState, UsersEffects, UsersSelectors } from './users';
import {
  PaymentsActions,
  PaymentsReducer,
  PaymentsState,
  PaymentsEffects,
  PaymentsSelectors,
} from './payments';
import {
  TransactionsActions,
  TransactionsReducer,
  TransactionsState,
  TransactionsEffects,
  TransactionsSelectors,
} from './transactions';
import {
  CashBooksActions,
  CashBooksReducer,
  CashBooksState,
  CashBooksEffects,
  CashBooksSelectors,
} from './cashBooks';
import {
  CostCentersActions,
  CostCentersReducer,
  CostCentersState,
  CostCentersEffects,
  CostCentersSelectors,
} from './costCenters';
import {
  JournalEntriesActions,
  JournalEntriesReducer,
  JournalEntriesState,
  JournalEntriesEffects,
  JournalEntriesSelectors,
} from './journalEntries';

import {
  ImportMappingsActions,
  ImportMappingsReducer,
  ImportMappingsState,
  ImportMappingsEffects,
  ImportMappingsSelectors,
} from './importMappings';

import {
  ImportContainersActions,
  ImportContainersReducer,
  ImportContainersState,
  ImportContainersEffects,
  ImportContainersSelectors,
} from './importContainers';

import {
  MatchingsActions,
  MatchingsReducer,
  MatchingsState,
  MatchingsEffects,
  MatchingsSelectors,
} from './matchings';

import {
  TransactionAssignsActions,
  TransactionAssignsReducer,
  TransactionAssignsState,
  TransactionAssignsEffects,
  TransactionAssignsSelectors,
} from './transactionAssigns';

import {
  PaymentInstanceEffects,
  PaymentInstanceActions,
  PaymentInstanceReducer,
  PaymentInstanceState,
  PaymentInstanceSelectors,
} from './paymentInstance';

export interface EntityState {
  categories: CategoriesState;
  refObjects: RefObjectsState;
  infoUnits: InfoUnitsState;
  partners: PartnersState;
  users: UsersState;
  payments: PaymentsState;
  transactions: TransactionsState;
  cashBooks: CashBooksState;
  costCenters: CostCentersState;
  journalEntries: JournalEntriesState;
  importMappings: ImportMappingsState;
  importContainers: ImportContainersState;
  matchings: MatchingsState;
  transactionAssigns: TransactionAssignsState;
  paymentInstance: PaymentInstanceState;
}

export function EntityReducer(state: EntityState, action: Action): EntityState {
  return combineReducers({
    categories: CategoriesReducer,
    refObjects: RefObjectsReducer,
    infoUnits: InfoUnitsReducer,
    partners: PartnersReducer,
    users: UsersReducer,
    payments: PaymentsReducer,
    transactions: TransactionsReducer,
    cashBooks: CashBooksReducer,
    costCenters: CostCentersReducer,
    journalEntries: JournalEntriesReducer,
    importMappings: ImportMappingsReducer,
    importContainers: ImportContainersReducer,
    matchings: MatchingsReducer,
    transactionAssigns: TransactionAssignsReducer,
    paymentInstance: PaymentInstanceReducer,
  })(state, action);
}

export const EntityEffects = [
  CategoriesEffects,
  RefObjEffects,
  InfoUnitsEffects,
  PartnersEffects,
  UsersEffects,
  PaymentsEffects,
  TransactionsEffects,
  CashBooksEffects,
  CostCentersEffects,
  JournalEntriesEffects,
  ImportMappingsEffects,
  ImportContainersEffects,
  MatchingsEffects,
  TransactionAssignsEffects,
  PaymentInstanceEffects,
];

export const EntityActions = {
  CategoriesActions,
  RefObjActions,
  InfoUnitsActions,
  PartnersActions,
  UsersActions,
  PaymentsActions,
  TransactionsActions,
  CashBooksActions,
  CostCentersActions,
  JournalEntriesActions,
  ImportMappingsActions,
  ImportContainersActions,
  MatchingsActions,
  TransactionAssignsActions,
  PaymentInstanceActions,
};

export const getEntityState = createFeatureSelector<EntityState>('entity');

// --- Categories ---
export const getCategoriesState = createSelector(getEntityState, (state: EntityState) => state.categories);
export const getCategoriesAll = createSelector(getCategoriesState, CategoriesSelectors.selectAll);

// --- RefObjects ---
export const getRefObjectsState = createSelector(getEntityState, (state: EntityState) =>
  state && state.refObjects ? state.refObjects : ({} as RefObjectsState),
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
export const getRefObjectById = createSelector(getRefObjectsAll, (refObjects, { id }) =>
  refObjects.find((refObject) => refObject.id === id),
);
export const getBookingAccounts = createSelector(
  (state, { id }) => getRefObjectById(state, { id }),
  getCommonAccounts,
  getRefObjectsAccountsLoading,
  getCommonAccountsLoading,
  (refObject: RefObject, commonAccounts, refObjectsAccountsLoading, commonAccountsLoading) => {
    const bookingAccounts = (refObject && refObject.bookingAccounts) || [];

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

// --- InfoUnits ---
export const getInfoUnitsState = createSelector(getEntityState, (state: EntityState) => state.infoUnits);

export const getInfoUnitsEntities = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectEntities);
export const getInfoUnitsAll = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectAll);
export const getInfoUnitsPagination = createSelector(getInfoUnitsState, (state) => state.pagination);
export const getSelectedInfoUnit = createSelector(getInfoUnitsState, (state) => state.selectedInfoUnit);
export const getInfoUnitsByStatusRange = (range) =>
  createSelector(getInfoUnitsAll, (infoUnits) =>
    infoUnits.filter((infoUnit) => {
      if (range?.min && !range?.max) {
        return InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber[range.min];
      }
      return (
        InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber[range.min] &&
        InfoUnitStatusNumber[infoUnit.status] < InfoUnitStatusNumber[range.max]
      );
    }),
  );
export const getInfoUnitsIsLoading = createSelector(getInfoUnitsState, (state) => state.isLoading);
export const getInfoUnitIsUpdating = createSelector(getInfoUnitsState, (state) => state.isInfoUnitUpdating);
export const getInfoUnitById = createSelector(getInfoUnitsAll, (infoUnits, id) =>
  infoUnits.find((infoUnit) => infoUnit.id === id),
);

export const getInfoUnitIsBumped = createSelector(getInfoUnitsState, (state) => state.isBumped);
export const getInfoUnitsByRefObject = createSelector(getInfoUnitsAll, (infoUnits, refObjectId) =>
  infoUnits.filter((infoUnit) => infoUnit.refObjectId === refObjectId),
);

// --- Partners ---
export const getPartnersState = createSelector(getEntityState, (state: EntityState) => state.partners);

export const getPartnersAll = createSelector(getPartnersState, PartnersSelectors.selectAll);

export const getCreditorsAll = createSelector(getPartnersAll, (partners) =>
  partners.filter((item) => item.type === PartnerType.creditor),
);

export const getDebtorsAll = createSelector(getPartnersAll, (partners) =>
  partners.filter((item) => item.type === PartnerType.debtor),
);

export const getPartnersIsLoading = createSelector(getPartnersState, (state) => state.isLoading);

export const getPartnersNameExists = ({ name, id }) =>
  createSelector(
    getPartnersAll,
    (partners) =>
      !!partners.find(
        (partner) =>
          partner.company &&
          name &&
          partner.company.toLowerCase() === name.toLowerCase() &&
          partner.id !== id,
      ),
  );

// --- Users ---
export const getUsersState = createSelector(getEntityState, (state: EntityState) => state.users);

export const getUsersAll = createSelector(getUsersState, UsersSelectors.selectAll);
export const getUsersIsLoading = createSelector(getUsersState, (state) => state.isLoading);

export const getUsersRights = createSelector(getUsersState, (state) => state.usersRights);
export const getUserRightsById = createSelector(getUsersRights, (usersRights, id) =>
  usersRights.find((userRight) => userRight.userId === id),
);
export const getRightsIsLoading = createSelector(getUsersState, (state) => state.isRightsLoading);

export const getUserEmailExists = ({ email, id }) =>
  createSelector(
    getUsersAll,
    (users) => !!users.find((user) => user.email && email && user.email === email && user.id !== id),
  );

// --- Payments ---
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
// --- Transactions ---
export const getTransactionsState = createSelector(
  getEntityState,
  (state: EntityState) => state.transactions,
);

export const getTransactionsAll = createSelector(getTransactionsState, TransactionsSelectors.selectAll);
export const getTransactionsIsLoading = createSelector(getTransactionsState, (state) => state.isLoading);
export const getPaging = createSelector(getTransactionsState, (state) => state.paging);

// --- CashBooks ---
export const getCashBooksState = createSelector(getEntityState, (state: EntityState) => state.cashBooks);

export const getCashBooksAll = createSelector(getCashBooksState, CashBooksSelectors.selectAll);
export const getCashBookById = createSelector(getCashBooksAll, (cashBooks, id) =>
  cashBooks.find((cashBook) => cashBook.id === id),
);
export const getCashBooksIsLoading = createSelector(getCashBooksState, (state) => state.isLoading);

// --- CostCenters ---
export const getCostCentersState = createSelector(getEntityState, (state: EntityState) => state.costCenters);

export const getCostCentersIsLoading = createSelector(getCostCentersState, (state) => state.isLoading);
export const getCostCentersAll = createSelector(getCostCentersState, CostCentersSelectors.selectAll);
export const getCostCenters1byRefObjectId = (refObjectId) =>
  createSelector(getCostCentersAll, (costCenters) =>
    costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId && costCenter.isCostCenter1),
  );
export const getCostCenters2byRefObjectId = (refObjectId) =>
  createSelector(getCostCentersAll, (costCenters) =>
    costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId && !costCenter.isCostCenter1),
  );
export const getCostCentersByRefObjectId = createSelector(getCostCentersAll, (costCenters, refObjectId) =>
  costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId),
);
export const getCostCenterNameExists = ({ name, id }) =>
  createSelector(
    getCostCentersAll,
    (costCenters) =>
      !!costCenters.find(
        (costCenter) =>
          name && costCenter?.name.toLowerCase() === name.toLowerCase() && costCenter?.id !== id,
      ),
  );

// --- PaymentInstance ---

export const paymentInstanceState = createSelector(
  getEntityState,
  (state: EntityState) => state.paymentInstance,
);
export const getPaymentInstanceIsLoading = createSelector(paymentInstanceState, (state) => state.isLoading);

export const getPaymentInstanceAll = createSelector(paymentInstanceState, PaymentInstanceSelectors.selectAll);

export const getPaymentInstancePagination = createSelector(paymentInstanceState, (state) => state.pagination);

export const getPaymentInstanceGroupPagination = (index: number) =>
  createSelector(paymentInstanceState, (state) => {
    return state.groups.pagination[index];
  });

export const getPaymentInstanceGroupDates = createSelector(
  paymentInstanceState,
  (state) => state.groups.dates,
);

export const getPaymentInstanceWithInfoUnit = createSelector(
  getPaymentInstanceAll,
  getInfoUnitsAll,
  (payments: PaymentInstanceWithInfoUnit[], info) => {
    return payments.map((payment: PaymentInstanceWithInfoUnit) => {
      const item: PaymentInstanceWithInfoUnit = { ...payment };
      item.infoUnit = info.filter((x) => x.id === payment.informationUnitId).shift();
      return item;
    });
  },
);

export const getPaymentInstancesIsLoading = createSelector(paymentInstanceState, (state) => state.isLoading);

export const getpaymentInstanceById = (id: number) =>
  createSelector(getPaymentInstanceAll, (paymentInstances) =>
    paymentInstances?.find((paymentInstance: PaymentInstance) => paymentInstance.id === id),
  );

export const getpaymentInstanceByInfoUnitId = (id: number, type?: string) =>
  createSelector(
    getPaymentInstanceAll,
    (paymentInstances) => {
      if (type === PaymentInstanceTypes.SCHEDULED) {
        return paymentInstances.filter(
          (paymentInstance: PaymentInstance) =>
            paymentInstance.informationUnitId === id && paymentInstance.type === type,
        );
      }
      if (type === PaymentInstanceTypes.REGULAR) {
        return paymentInstances?.find(
          (paymentInstance: PaymentInstance) =>
            paymentInstance.informationUnitId === id && paymentInstance.type === type,
        );
      }
      return paymentInstances.filter((paymentInstance) => paymentInstance.informationUnitId === id);
    },
    // paymentInstances?.find((paymentInstance) => paymentInstance.informationUnitId === id),
  );

export const getRegularJournalEntriesByInfoUnitId = (id: number) =>
  createSelector(
    getpaymentInstanceByInfoUnitId(id, PaymentInstanceTypes.REGULAR),
    (paymentInstace: PaymentInstance) => paymentInstace?.journalEntries,
  );

export const getSheduledJournalEntriesByInfoUnitId = (id: number) =>
  createSelector(
    getpaymentInstanceByInfoUnitId(id, PaymentInstanceTypes.SCHEDULED),
    (paymentInstaces: PaymentInstance[]) =>
      paymentInstaces.map((paymentInstace) => ({
        journalEntries: paymentInstace.journalEntries,
        executionDateTime: paymentInstace?.executionDate,
      })),
  );

export const getPaymentsForApproveAndValidateByInfoUnitId = (id: number) =>
  createSelector(getpaymentInstanceByInfoUnitId(id), (paymentInstaces: PaymentInstance[]) =>
    paymentInstaces.map((paymentInstace) => ({
      journalEntries: paymentInstace.journalEntries,
      executionDateTime: paymentInstace?.executionDate,
      approvedDate: paymentInstace?.approvedDate,
      validatedDate: paymentInstace?.validatedDate,
      dueDate: paymentInstace?.dueDate,
      id: paymentInstace?.id,
    })),
  );

export const getPaymentInstancesSortedByDueDate = () =>
  createSelector(getPaymentInstanceAll, (paymentInstances: PaymentInstance[]) =>
    paymentInstances
      .filter((paymentInstance) => paymentInstance?.approvedDate)
      .filter((paymentInstance) => !paymentInstance?.paid)
      .sort((a, b) => {
        const dateA = new Date(a.dueDate);
        const dateB = new Date(b.dueDate);
        if (isNaN(dateA.getTime()) || isNaN(dateB.getTime())) {
          return 0;
        }
        return dateA.getTime() - dateB.getTime();
      })
      .reduce((groups, paymentInstance) => {
        const date = paymentInstance.dueDate.slice(0, 7);
        if (!groups[date]) {
          // eslint-disable-next-line no-param-reassign
          groups[date] = [];
        }
        groups[date].push(paymentInstance);
        return groups;
      }, {}),
  );

// --- JournalEntries ---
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
          .filter((journalEntrie) => journalEntrie?.refObjectId === refObjectId)
          .filter((journalEntrie) => journalEntrie[dateType])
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
          .filter((journalEntrie) => {
            const date = new Date(journalEntrie[dateType]);
            return dateRange?.fromDate
              ? date >= dateRange?.fromDate && date <= dateRange?.toDate
              : journalEntrie;
          })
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

// --- ImportMappings ---
export const getImportMappingsState = createSelector(
  getEntityState,
  (state: EntityState) => state.importMappings,
);

export const getImportMappingsAll = createSelector(getImportMappingsState, ImportMappingsSelectors.selectAll);
export const getImportMappingsIsLoading = createSelector(getImportMappingsState, (state) => state.isLoading);
export const getImportMappingsByRefObjectId = (refObjectId) =>
  createSelector(getImportMappingsAll, (importMappings) =>
    importMappings.filter((importMapping) => importMapping.refObjectId === refObjectId),
  );
export const getImportMappingNameExists = createSelector(
  getImportMappingsAll,
  (importMappings, { name }) =>
    !!importMappings.find(
      (importMapping) => name && importMapping?.name?.toLowerCase() === name.toLowerCase(),
    ),
);

// --- ImportContainers ---
export const getImportContainersState = createSelector(
  getEntityState,
  (state: EntityState) => state.importContainers,
);

export const getImportContainersAll = createSelector(
  getImportContainersState,
  ImportContainersSelectors.selectAll,
);
export const getImportContainersIsLoading = createSelector(
  getImportContainersState,
  (state) => state.isLoading,
);
export const getImportContainersByRefObjectId = (refObjectId) =>
  createSelector(getImportContainersAll, (importContainers) =>
    importContainers.filter((importMapping) => importMapping.refObjectId === refObjectId),
  );
export const getImportData = createSelector(getImportContainersState, (state) => state.importData);
export const getImportDataIsLoading = createSelector(
  getImportContainersState,
  (state) => state.importDataIsLoading,
);
export const getImportContainerIsCreating = createSelector(
  getImportContainersState,
  (state) => state.isCreating,
);

// --- Matchings ---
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

// --- TransactionAssigns ---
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
export const getFilteredTransaction = createSelector(
  getTransactionAssignsAll,
  (transactionAssign, filter) => {
    return transactionAssign.filter(
      (item) =>
        `${new Date(item.created).getFullYear()}-${new Date(item.created).getMonth() + 1}` === filter.month &&
        item.journalEntry.refObjectId === filter.refObjectId &&
        (filter.bankAccountId ? item.transaction.accountId === filter.bankAccountId : true),
    );
  },
);
