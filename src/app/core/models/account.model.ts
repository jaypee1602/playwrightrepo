import { AccountType } from './paymentAccount.model';

export interface AccountCategory {
  id: number;
  name: string;
  accountIds: number[];
  children: AccountCategory[];
}

export interface Account {
  id: number;
  name: string;
  accountNumber?: number;
  accountType?: AccountType;
  accountCategory?: AccountCategory;
  refPersonAccount?: boolean;
  refEstateAccount?: boolean;
  refEnterpriseAccount?: boolean;
  // value and label fields added for handling tax accounts percents
  value?: number;
  label?: string;
}

export interface AccountsGroup {
  accounts: Account[];
  category: string;
  $collapsed: boolean;
}

export function generateMockAccount(): Account {
  return {
    id: 139,
    name: 'Personenkonto',
    accountNumber: 70001,
    accountType: AccountType.GENERAL,
    accountCategory: {
      id: 138,
      name: 'Test Booking Account Category 1',
      children: [],
      accountIds: [],
    },
    refPersonAccount: false,
    refEstateAccount: false,
    refEnterpriseAccount: false,
  };
}

export function generateMockAccounts(): Account[] {
  return [
    {
      id: 139,
      name: 'Personenkonto',
      accountNumber: 70001,
      accountType: AccountType.GENERAL,
      accountCategory: {
        id: 138,
        name: 'Test Booking Account Category 1',
        children: [],
        accountIds: [],
      },
      refPersonAccount: false,
      refEstateAccount: false,
      refEnterpriseAccount: false,
    },
    {
      id: 140,
      name: 'Personenkonto2',
      accountNumber: 70002,
      accountType: AccountType.GENERAL,
      accountCategory: {
        id: 138,
        name: 'Test Booking Account Category 2',
        children: [],
        accountIds: [],
      },
      refPersonAccount: false,
      refEstateAccount: false,
      refEnterpriseAccount: false,
    },
  ];
}
