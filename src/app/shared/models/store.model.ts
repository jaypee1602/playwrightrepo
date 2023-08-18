import { CategoriesState } from '@app/store/entities/categories';
import { RefObjectsState } from '@app/store/entities/refObjects';
import { InfoUnitsState } from '@app/store/entities/infoUnits';
import { PartnersState } from '@app/store/entities/partners';
import { UsersState } from '@app/store/entities/users';
import { PaymentsState } from '@app/store/entities/payments';
import { TransactionsState } from '@app/store/entities/transactions';
import { CashBooksState } from '@app/store/entities/cashBooks';
import { CostCentersState } from '@app/store/entities/costCenters';
import { JournalEntriesState } from '@app/store/entities/journalEntries';
import { ImportMappingsState } from '@app/store/entities/importMappings';
import { ImportContainersState } from '@app/store/entities/importContainers';
import { MatchingsState } from '@app/store/entities/matchings';
import { TransactionAssignsState } from '@app/store/entities/transactionAssigns';
import { PaymentInstanceState } from '@app/store/entities/paymentInstance';
import { AuthState } from '@app/store/auth';
import { MyUserState } from '@app/store/my-user';
import { UnifiedProcessViewState } from '@app/store/unified-process-view';
import { BanksState } from '@app/store/banks';
import { BankAccountingState } from '@app/store/bank-accounting';
import { ActionItemsState } from '@app/store/action-items';
import { DashboardState } from '@app/store/dashboard';
import { FinancialAssetsState } from '@app/store/entities/financialAssets';

export interface State {
  entity: EntityState;
  auth: AuthState;
  myUser: MyUserState;
  unifiedProcessView: UnifiedProcessViewState;
  banks: BanksState;
  bankAccounting: BankAccountingState;
  dashboard: DashboardState;
  actionItems: ActionItemsState;
}

export interface EntityState {
  financialAssets: FinancialAssetsState;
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
