import {
  createSelector,
  createFeatureSelector,
  combineReducers,
  Action,
} from '@ngrx/store';
import {CategoriesActions, CategoriesReducer, CategoriesState, CategoriesEffects, CategoriesSelectors} from './categories';
import {RefObjActions, RefObjectsReducer, RefObjectsState, RefObjEffects, RefObjectsSelectors} from './refObjects';
import {InfoUnitsActions, InfoUnitsReducer, InfoUnitsState, InfoUnitsEffects, InfoUnitsSelectors} from './infoUnits';
import {PartnersActions, PartnersReducer, PartnersState, PartnersEffects, PartnersSelectors} from './partners';
import {UsersActions, UsersReducer, UsersState, UsersEffects, UsersSelectors} from './users';
import {PaymentsActions, PaymentsReducer, PaymentsState, PaymentsEffects, PaymentsSelectors} from './payments';
import {TransactionsActions, TransactionsReducer, TransactionsState, TransactionsEffects, TransactionsSelectors} from './transactions';
import {CashBooksActions, CashBooksReducer, CashBooksState, CashBooksEffects, CashBooksSelectors} from './cashBooks';
import {CostCentersActions, CostCentersReducer, CostCentersState, CostCentersEffects, CostCentersSelectors} from './costCenters';
import {JournalEntriesActions, JournalEntriesReducer, JournalEntriesState, JournalEntriesEffects, JournalEntriesSelectors} from './journalEntries';
import {PartnerType} from '@app/core/models';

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
}

export function EntityReducer(state: EntityState, action: Action) {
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
    journalEntries: JournalEntriesReducer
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
  JournalEntriesEffects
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
  JournalEntriesActions
};

export const getEntityState = createFeatureSelector<EntityState>('entity');

// --- Categories ---
export const getCategoriesState = createSelector(getEntityState, (state: EntityState) => state.categories);
export const getCategoriesAll = createSelector(getCategoriesState, CategoriesSelectors.selectAll);


// --- RefObjects ---
export const getRefObjectsState = createSelector(getEntityState, (state: EntityState) =>
  (state.refObjects ? state.refObjects : {} as RefObjectsState));
export const getRefObjectsRootId = createSelector(getRefObjectsState, state => state.rootId);
export const getRefObjectsAll = createSelector(getRefObjectsState, RefObjectsSelectors.selectAll);
export const getRefObjectsLoading = createSelector(getRefObjectsState, state => state.isLoading);
export const getRefObjectsAccountsLoading = createSelector(getRefObjectsState, state => state.bookingAccountsLoading);
export const getRefObjectsTree = createSelector(getRefObjectsState, getRefObjectsRootId,
  (state, rootId) => tree(state.entities, rootId)
);
export const getCommonAccounts = createSelector(getRefObjectsState, state => state.commonAccounts);
export const getTaxAccounts = createSelector(getRefObjectsState, state => state.taxAccounts);
export const getRefObjectById = createSelector(getRefObjectsAll,
  (refObjects, {id}) => refObjects.find(refObject => refObject.id === id)
);
export const getBookingAccounts = createSelector(
  (state, {id}) => getRefObjectById(state, {id}), getCommonAccounts, (refObject, commonAccounts) =>
    refObject && commonAccounts && refObject.bookingAccounts ? handleAccounts(refObject.bookingAccounts, commonAccounts) : []
);

function handleAccounts(bookingAccounts, commonAccounts) {
  return [...bookingAccounts, ...commonAccounts].sort((a, b) => {
    const nameA = a.name.toUpperCase();
    const nameB = b.name.toUpperCase();
    if (nameA < nameB) {
      return -1;
    }
    if (nameA > nameB) {
      return 1;
    }
    return 0;
  });
}

function tree(entities, id) {
  const node = entities[id];
  return node && {...node, children: node.children.map(id => tree(entities, id))};
}

// Totals
export const getAccountsTotalsLoading = createSelector(getRefObjectsState, state => state.accountsTotalsLoading);
export const getBalanceSheetItemsLoading = createSelector(getRefObjectsState, state => state.balanceSheetItemsTotalsLoading);
export const getAccountTotals = createSelector(getRefObjectsState, state => state.accountTotals);
export const getBalanceSheetTotals = createSelector(getRefObjectsState, state => state.balanceSheetTotals);
export const getBalanceSheetTotalsByRefObjectId = createSelector(getBalanceSheetTotals,
  (balanceSheetTotals, id) => balanceSheetTotals[id] ? balanceSheetTotals[id] : null
);
export const getAccountTotalsByRefObjectId = createSelector(getAccountTotals,
  (accountTotals, id) => accountTotals[id] ? accountTotals[id] : null
);


// --- InfoUnits ---
export const getInfoUnitsState = createSelector(getEntityState, (state: EntityState) => state.infoUnits);

export const getInfoUnitsEntities = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectEntities);
export const getInfoUnitsAll = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectAll);
export const getInfoUnitsByStatusRange = createSelector(getInfoUnitsAll,
  (infoUnits, range) => infoUnits.filter(infoUnit => infoUnit.status >= range.min && infoUnit.status <= range.max)
);
export const getInfoUnitById = createSelector(getInfoUnitsAll,
  (infoUnits, id) => infoUnits.find(infoUnit => infoUnit.id === id)
);
export const getInfoUnitIsBumped = createSelector(getInfoUnitsState, state => state.isBumped);


// --- Partners ---
export const getPartnersState = createSelector(getEntityState, (state: EntityState) => state.partners);

export const getPartnersAll = createSelector(getPartnersState, PartnersSelectors.selectAll);

export const getCreditorsAll = createSelector(getPartnersAll, partners =>
  partners.filter(item => item.type === PartnerType.creditor));

export const getDebtorsAll = createSelector(getPartnersAll, partners =>
  partners.filter(item => item.type === PartnerType.debtor));

export const getPartnersIsLoading = createSelector(getPartnersState, state => state.isLoading);

export const getPartnersNameExists = createSelector(getPartnersAll,
  (partners, {name, id}) => !!partners.find(partner => partner.name === name && partner.id !== id)
);


// --- Users ---
export const getUsersState = createSelector(getEntityState, (state: EntityState) => state.users);

export const getUsersAll = createSelector(getUsersState, UsersSelectors.selectAll);
export const getUsersIsLoading = createSelector(getUsersState, state => state.isLoading);

export const getUsersRights = createSelector(getUsersState, state => state.usersRights);
export const getRightsIsLoading = createSelector(getUsersState, state => state.isRightsLoading);

export const getUsersNameExists = createSelector(getUsersAll,
  (users, {username, id}) => !!users.find(user => user.username === username && user.id !== id)
);

// --- Payments ---
export const getPaymentsState = createSelector(getEntityState, (state: EntityState) => state.payments);

export const getPaymentsAll = createSelector(getPaymentsState, PaymentsSelectors.selectAll);
export const getPaymentsIsLoading = createSelector(getPaymentsState, state => state.isLoading);

// --- Transactions ---
export const getTransactionsState = createSelector(getEntityState, (state: EntityState) => state.transactions);

export const getTransactionsAll = createSelector(getTransactionsState, TransactionsSelectors.selectAll);
export const getTransactionsIsLoading = createSelector(getTransactionsState, state => state.isLoading);
export const getPaging = createSelector(getTransactionsState, state => state.paging);

// --- CashBooks ---
export const getCashBooksState = createSelector(getEntityState, (state: EntityState) => state.cashBooks);

export const getCashBooksAll = createSelector(getCashBooksState, CashBooksSelectors.selectAll);
export const getCashBookById = createSelector(getCashBooksAll,
  (cashBooks, id) => cashBooks.find(cashBook => cashBook.id === id)
);
export const getCashBooksIsLoading = createSelector(getCashBooksState, state => state.isLoading);


// --- CostCenters ---
export const getCostCentersState = createSelector(getEntityState, (state: EntityState) => state.costCenters);

export const getCostCentersIsLoading = createSelector(getCostCentersState, state => state.isLoading);
export const getCostCentersAll = createSelector(getCostCentersState, CostCentersSelectors.selectAll);
export const getCostCenters1byRefObjectId = createSelector(getCostCentersAll,
  (costCenters, refObjectId) =>
    costCenters.filter(costCenter => costCenter.refObjectId === refObjectId && costCenter.isCostCenter1)
);
export const getCostCenters2byRefObjectId = createSelector(getCostCentersAll,
  (costCenters, refObjectId) =>
    costCenters.filter(costCenter => costCenter.refObjectId === refObjectId && !costCenter.isCostCenter1)
);


// --- JournalEntries ---
export const getJournalEntriesState = createSelector(getEntityState, (state: EntityState) => state.journalEntries);

export const getJournalEntriesAll = createSelector(getJournalEntriesState, JournalEntriesSelectors.selectAll);
export const getJournalEntriesIsLoading = createSelector(getJournalEntriesState, state => state.isLoading);
