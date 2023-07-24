import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter, Dictionary } from '@ngrx/entity';
import {
  Account,
  RefObject,
  TotalsDescriptor,
  AccountAmountsCalculation,
  RefObjectsAmountsCalculation,
  RefObjectEarningsCalculation,
  RefObjectAssetsCalculation,
} from '@app/shared/models';
import { TAX_ACCOUNT_NUMBERS } from '@app/shared/constants';
import { RefObjActions } from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject> {
  isLoading: boolean;
  bookingAccountsLoading: boolean;
  commonAccountsLoading: boolean;
  balanceSheetItemsTotalsLoading: boolean;
  accountsTotalsLoading: boolean;
  guvAccountsTotalsLoading: boolean;
  entities: Dictionary<RefObject>;
  guvAccountTotals: Dictionary<TotalsDescriptor>;
  accountTotals: Dictionary<AccountAmountsCalculation>;
  accountCategories: Dictionary<TotalsDescriptor[]>;
  commonAccounts: Account[];
  taxAccounts: Account[];
  refObjectAmountsCalculationLoading: boolean;
  refObjectAmountsCalculation: RefObjectsAmountsCalculation;
  refObjectsAmountsCalculation: RefObjectsAmountsCalculation[];
  refObjectEarningsCalculation: RefObjectEarningsCalculation;
  refObjectEarningsCalculationLoading: boolean;
  refObjectAssetsAmountsCalculation: RefObjectAssetsCalculation;
  refObjectAssetsCalculationLoading: boolean;
}
export const adapter: EntityAdapter<RefObject> = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState({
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
  taxAccounts: null,
  refObjectsAmountsCalculation: [],
  refObjectAmountsCalculation: null,
  refObjectAmountsCalculationLoading: false,
  refObjectEarningsCalculation: null,
  refObjectEarningsCalculationLoading: false,
  refObjectAssetsAmountsCalculation: null,
  refObjectAssetsCalculationLoading: false,
});

const getAccounts = (accounts) => {
  const commonAccounts = [];
  const taxAccounts = [];
  accounts.forEach((item) => {
    if (TAX_ACCOUNT_NUMBERS.includes(item.accountNumber)) {
      taxAccounts.push(item);
    } else {
      commonAccounts.push(item);
    }
  });
  return { commonAccounts, taxAccounts };
};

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
  on(RefObjActions.loadAccountCategoriesSuccess, (state, { refObjectId, totals }) => {
    const accountCategories = { ...state.accountCategories };
    accountCategories[refObjectId] = totals;

    return {
      ...state,
      accountCategories,
      balanceSheetItemsTotalsLoading: false,
    };
  }),
  on(RefObjActions.loadBookingAccountsTotals, (state) => ({
    ...state,
    accountsTotalsLoading: true,
  })),
  on(RefObjActions.loadBookingAccountsTotalsFail, (state) => ({
    ...state,
    accountsTotalsLoading: false,
  })),
  on(RefObjActions.loadBookingAccountsTotalsSuccess, (state, { refObjectId, totals }) => {
    const accountTotals = { ...state.accountTotals };
    accountTotals[refObjectId] = totals;

    return {
      ...state,
      accountTotals,
      accountsTotalsLoading: false,
    };
  }),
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
  on(RefObjActions.loadBookingAccountsSuccess, (state, { refObjectId, accounts }) => {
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
        Object.prototype.hasOwnProperty.call(entry[1], 'bookingAccounts'),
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
  }),
  on(RefObjActions.loadCommonAccounts, RefObjActions.initLoadCommonAccounts, (state) => ({
    ...state,
    commonAccountsLoading: true,
  })),
  on(RefObjActions.loadCommonAccountsFail, RefObjActions.initLoadCommonAccountsFail, (state) => ({
    ...state,
    commonAccountsLoading: false,
  })),
  on(
    RefObjActions.loadCommonAccountsSuccess,
    RefObjActions.initLoadCommonAccountsSuccess,
    (state, { accounts }) => {
      const { commonAccounts, taxAccounts } = getAccounts(accounts);
      return {
        ...state,
        commonAccounts,
        taxAccounts,
        commonAccountsLoading: false,
      };
    },
  ),
  on(RefObjActions.LoadRefObjectsAmountsCalculationSuccess, (state, { refObjectsAmountsCalculation }) => {
    return {
      ...state,
      refObjectsAmountsCalculation,
      refObjectAmountsCalculationLoading: false,
    };
  }),
  on(RefObjActions.LoadRefObjectAmountsCalculationSuccess, (state, { refObjectAmountsCalculation }) => ({
    ...state,
    refObjectAmountsCalculation,
    refObjectAmountsCalculationLoading: false,
  })),
  on(RefObjActions.loadRefObjectAmountsCalculation, (state) => ({
    ...state,
    refObjectAmountsCalculationLoading: true,
  })),
  on(RefObjActions.LoadRefObjecstAmountsCalculationFail, (state) => ({
    ...state,
    refObjectAmountsCalculationLoading: false,
  })),
  on(RefObjActions.clearRefObjectAmountsCalculation, (state) => ({
    ...state,
    refObjectAssetsCalculation: null,
    refObjectAmountsCalculation: null,
    refObjectEarningsCalculation: null,
    refObjectAssetsCalculationLoading: false,
    refObjectAmountsCalculationLoading: false,
    refObjectEarningsCalculationLoading: false,
  })),
  on(
    RefObjActions.loadRefObjectErningsAmountsCalculationSuccess,
    (state, { refObjectEarningsCalculation }) => ({
      ...state,
      refObjectEarningsCalculation,
      refObjectEarningsCalculationLoading: false,
    }),
  ),
  on(RefObjActions.loadRefObjectErningsAmountsCalculationFail, (state) => ({
    ...state,
    refObjectEarningsCalculationLoading: false,
  })),
  on(RefObjActions.loadRefObjectErningsAmountsCalculation, (state) => ({
    ...state,
    refObjectEarningsCalculationLoading: true,
  })),
  on(RefObjActions.loadRefObjectAssetsAmountsCalculation, (state) => ({
    ...state,
    refObjectAssetsCalculationLoading: true,
  })),
  on(
    RefObjActions.loadRefObjectAssetsAmountsCalculationSuccess,
    (state, { refObjectAssetsAmountsCalculation }) => ({
      ...state,
      refObjectAssetsAmountsCalculation,
      refObjectAssetsCalculationLoading: false,
    }),
  ),
  on(RefObjActions.loadRefObjectAssetsAmountsCalculationFail, (state) => ({
    ...state,
    refObjectAssetsCalculationLoading: false,
  })),
);

export function RefObjectsReducer(state: RefObjectsState, action: Action): RefObjectsState {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();
