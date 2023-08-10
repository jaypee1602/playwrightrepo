import { combineReducers, Action } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import {
  FinancialAssetsActions,
  FinancialAssetsEffects,
  FinancialAssetsReducer,
} from '@app/store/entities/financialAssets';

import { CategoriesActions, CategoriesReducer, CategoriesEffects } from './categories';
import { RefObjActions, RefObjectsReducer, RefObjEffects } from './refObjects';
import { InfoUnitsActions, InfoUnitsReducer, InfoUnitsEffects } from './infoUnits';
import { PartnersActions, PartnersReducer, PartnersEffects } from './partners';
import { UsersActions, UsersReducer, UsersEffects } from './users';
import { PaymentsActions, PaymentsReducer, PaymentsEffects } from './payments';
import { TransactionsActions, TransactionsReducer, TransactionsEffects } from './transactions';
import { CashBooksActions, CashBooksReducer, CashBooksEffects } from './cashBooks';
import { CostCentersActions, CostCentersReducer, CostCentersEffects } from './costCenters';
import { JournalEntriesActions, JournalEntriesReducer, JournalEntriesEffects } from './journalEntries';

import { ImportMappingsActions, ImportMappingsReducer, ImportMappingsEffects } from './importMappings';

import {
  ImportContainersActions,
  ImportContainersReducer,
  ImportContainersEffects,
} from './importContainers';

import { MatchingActions, MatchingsReducer, MatchingsEffects } from './matchings';

import {
  TransactionAssignsActions,
  TransactionAssignsReducer,
  TransactionAssignsEffects,
} from './transactionAssigns';

import { PaymentInstanceEffects, PaymentInstanceActions, PaymentInstanceReducer } from './paymentInstance';

export function EntityReducer(state: EntityState, action: Action): EntityState {
  return combineReducers({
    financialAssets: FinancialAssetsReducer,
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
  FinancialAssetsEffects,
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
  FinancialAssetsActions,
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
  MatchingsActions: MatchingActions,
  TransactionAssignsActions,
  PaymentInstanceActions,
};
