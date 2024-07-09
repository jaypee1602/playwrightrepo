import { NodeTypeIds } from '@app/shared/models/refObject.model';
import { AccountType } from './paymentAccount.model';

export interface AccountCategory {
  id: number;
  name: string;
  accountIds: number[];
  children: AccountCategory[];
}

export interface Account {
  id: string;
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
  number?: number;
  isBookable?: boolean;
  isAutomatic?: boolean;
  isCompatibleWithTxAssign?: boolean;
  compatibleTaxScenarios?: CompatibleTaxScenarios;
  accountGroupForEnterpriseUnit?: number;
  accountGroupForPersonUnit?: number;
  accountGroupForRealEstateUnit?: number;
}

export interface CompatibleTaxScenarios {
  possibleTaxTypes: string[];
  possibleVatTypes: string[];
}

export interface AccountsObject {
  [key: string]: Account[];
}

export enum TaxAccountType {
  '19%' = '19%',
  '7%' = '7%',
  I_NONE = 'I_NONE',
  O_NONE = 'O_NONE',
  O0 = 'O_0',
  O7 = 'O_7',
  O19 = 'O_19',
  IO = 'I_0',
  I7 = 'I_7',
  I19 = 'I_19',
  RC19 = 'I_RC_19',
  RC7 = 'I_RC_7',
  IG19 = 'I_RC_ICA_19',
  IG7 = 'I_RC_ICA_7',
}

export enum BankAccountType {
  CHECKING = 'Checking',
  SAVINGS = 'Savings',
  CREDIT_CARD = 'CreditCard',
  SECURITY = 'Security',
  LOAN = 'Loan',
  MEMBERSHIP = 'Membership',
  BUASPAREN = 'Buasparen',
}

export enum TaxAccountGroupType {
  INCOMING = 'INCOMING_INVOICE',
  OUTGOING = 'OUTGOING_INVOICE',
  ALL = 'ALL',
}

export interface TaxAccountConditionKey {
  isIncomingInvoice: boolean;
  isQuota: boolean;
  refObjectType: NodeTypeIds;
  taxAccountType: TaxAccountType;
}

export interface TaxAccountGroup {
  id: TaxAccountType;
  value: number;
  label: string;
}

export interface TaxTypes {
  id: string;
  value: number | string;
  label: string;
}

export interface TaxAccountPositionsDescriptor {
  creditAccountNumber?: number;
  debitAccountNumber?: number;
}

export interface AccountsGroup {
  accounts: Account[];
  category: string;
  $collapsed: boolean;
}

export function generateMockAccount(): Account {
  return {
    id: '139',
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
      id: '139',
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
      id: '140',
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
