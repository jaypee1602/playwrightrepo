import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface BankAccountsOverviewWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface BankAccountsOverviewWidgetData {
  total: number;
  bankAccounts: BankAccountsOverviewWidgetDataBankAccount[];
}

export interface BankAccountsOverviewWidgetDataBankAccount {
  name: string;
  aliasName: string;
  currency: string;
  balance: number;
  updatedAt: string;
}
