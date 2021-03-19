import { Action, createReducer, on } from '@ngrx/store';
import {
  EntityState,
  createEntityAdapter,
  EntityAdapter,
  Dictionary,
} from '@ngrx/entity';
import {
  Account,
  RefObject,
  TotalsDescriptor,
  AccountTotalsDescriptor,
} from '@app/core/models';
import { TaxAccountsNumbers } from '@app/constants';
import { RefObjActions } from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject> {
  rootId: number;
  isLoading: boolean;
  bookingAccountsLoading: boolean;
  commonAccountsLoading: boolean;
  balanceSheetItemsTotalsLoading: boolean;
  accountsTotalsLoading: boolean;
  guvAccountsTotalsLoading: boolean;
  entities: Dictionary<RefObject>;
  guvAccountTotals: Dictionary<TotalsDescriptor>;
  accountTotals: Dictionary<AccountTotalsDescriptor[]>;
  accountCategories: Dictionary<TotalsDescriptor[]>;
  commonAccounts: Account[];
  taxAccounts: Account[];
}
export const adapter: EntityAdapter<RefObject> = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState({
  rootId: null,
  isLoading: false,
  bookingAccountsLoading: false,
  commonAccountsLoading: false,
  accountsTotalsLoading: false,
  balanceSheetItemsTotalsLoading: false,
  guvAccountsTotalsLoading: false,
  entities: {},
  accountTotals: {},
  accountCategories: {},
  guvAccountTotals: {},
  commonAccounts: [],
  taxAccounts: [],
});

const reducer = createReducer(
  initialState,
  on(RefObjActions.RefObjLoad, (state) => ({ ...state, isLoading: true })),
  on(RefObjActions.RefObjLoadSuccess, (state, { refObjects }) =>
    adapter.upsertMany(refObjects, { ...state, isLoading: false }),
  ),
  on(
    RefObjActions.CreateRefObject,
    RefObjActions.UpdateRefObject,
    RefObjActions.DeleteRefObject,
    (state) => ({
      ...state,
      isLoading: true,
    }),
  ),
  on(
    RefObjActions.CreateRefObjectFail,
    RefObjActions.UpdateRefObjectFail,
    RefObjActions.DeleteRefObjectFail,
    (state) => ({
      ...state,
      isLoading: false,
    }),
  ),
  on(RefObjActions.CreateRefObjectSuccess, (state, { refObject }) =>
    adapter.addOne(refObject, { ...state, isLoading: false }),
  ),
  on(RefObjActions.UpdateRefObjectSuccess, (state, { refObject }) =>
    adapter.upsertOne(refObject, { ...state, isLoading: false }),
  ),
  on(RefObjActions.DeleteRefObjectSuccess, (state, { id }) =>
    adapter.removeOne(id, { ...state, isLoading: false }),
  ),
  on(RefObjActions.loadAccountCategories, (state) => ({
    ...state,
    balanceSheetItemsTotalsLoading: true,
  })),
  on(RefObjActions.loadAccountCategoriesFail, (state) => ({
    ...state,
    balanceSheetItemsTotalsLoading: false,
  })),
  on(
    RefObjActions.loadAccountCategoriesSuccess,
    (state, { refObjectId, totals }) => {
      const accountCategories = { ...state.accountCategories };
      accountCategories[refObjectId] = totals;

      return {
        ...state,
        accountCategories,
        balanceSheetItemsTotalsLoading: false,
      };
    },
  ),
  on(RefObjActions.loadBookingAccountsTotals, (state) => ({
    ...state,
    accountsTotalsLoading: true,
  })),
  on(RefObjActions.loadBookingAccountsTotalsFail, (state) => ({
    ...state,
    accountsTotalsLoading: false,
  })),
  on(
    RefObjActions.loadBookingAccountsTotalsSuccess,
    (state, { refObjectId, totals }) => {
      const accountTotals = { ...state.accountTotals };
      accountTotals[refObjectId] = totals;

      return {
        ...state,
        accountTotals,
        accountsTotalsLoading: false,
      };
    },
  ),
  on(RefObjActions.loadGuvAccounts, (state) => ({
    ...state,
    guvAccountsTotalsLoading: true,
  })),
  on(RefObjActions.loadGuvAccountsFail, (state) => ({
    ...state,
    guvAccountsTotalsLoading: false,
  })),
  on(RefObjActions.loadGuvAccountsSuccess, (state, { refObjectId, totals }) => {
    const guvAccountTotals = { ...state.guvAccountTotals };
    guvAccountTotals[refObjectId] = totals;

    return {
      ...state,
      guvAccountTotals,
      guvAccountsTotalsLoading: false,
    };
  }),
  on(RefObjActions.loadBookingAccounts, (state) => ({
    ...state,
    bookingAccountsLoading: true,
  })),
  on(RefObjActions.RefObjLoadAfterBatchSaving, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(
    RefObjActions.loadBookingAccountsSuccess,
    (state, { refObjectId, accounts }) => {
      const { entities } = state;
      if (entities[refObjectId]) {
        return adapter.upsertOne(
          { ...entities[refObjectId], bookingAccounts: [...accounts] },
          {
            ...state,
            entities,
            bookingAccountsLoading: false,
          },
        );
      }

      if (
        Object.entries(entities).every((entry) =>
          entry[1].hasOwnProperty('bookingAccounts'),
        )
      ) {
        return {
          ...state,
          entities,
          bookingAccountsLoading: false,
        };
      }
      return {
        ...state,
        entities,
      };
    },
  ),
  on(
    RefObjActions.loadCommonAccounts,
    RefObjActions.initLoadCommonAccounts,
    (state) => ({ ...state, commonAccountsLoading: true }),
  ),
  on(
    RefObjActions.loadCommonAccountsFail,
    RefObjActions.initLoadCommonAccountsFail,
    (state) => ({
      ...state,
      commonAccountsLoading: false,
    }),
  ),
  on(
    RefObjActions.loadCommonAccountsSuccess,
    RefObjActions.initLoadCommonAccountsSuccess,
    (state, { accounts }) => ({
      ...state,
      commonAccounts: [...accounts],
      taxAccounts: setTaxAccounting([...accounts]),
      commonAccountsLoading: false,
    }),
  ),
);

function setTaxAccounting(accounts) {
  const taxAccount = accounts.find(
    (item) => item.accountNumber === TaxAccountsNumbers.eigene,
  );
  const taxAccount19 = accounts.find(
    (item) => item.accountNumber === TaxAccountsNumbers['19%'],
  );
  const taxAccount7 = accounts.find(
    (item) => item.accountNumber === TaxAccountsNumbers['7%'],
  );
  const taxAccounts = [
    { ...taxAccount },
    { ...taxAccount19 },
    { ...taxAccount7 },
  ];

  // added value and label fields for handling tax accounts percents
  taxAccounts.forEach((account) => {
    if (account.accountNumber === TaxAccountsNumbers.eigene) {
      account.value = null;
      account.label = 'eigene';
    } else if (account.accountNumber === TaxAccountsNumbers['19%']) {
      account.value = 0.19;
      account.label = '19%';
    } else if (account.accountNumber === TaxAccountsNumbers['7%']) {
      account.value = 0.07;
      account.label = '7%';
    }
  });
  return taxAccounts;
}

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();
