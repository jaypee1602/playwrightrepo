export enum BpaCategoryTypes {
  VALUES = 'VALUES',
  SUM = 'SUM',
  CATEGORY = 'CATEGORY',
  DENSE_CATEGORY = 'DENSE_CATEGORY',
  DENSE_SUM = 'DENSE_SUM',
}

export interface BpaMonths {
  year: number;
  month: number;
  categories: BpaCategory[];
}

export interface BpaCategory {
  rowId: number;
  type: string;
  name: string;
  amount: number;
  accountDetails?: BpaAccountDetails[];
  allAccounts?: BpaAccountDetails[];
  allSumAccounts?: number[];
}

export interface BpaAccountDetails {
  amount: number;
  account: number;
}

export interface BpaGraphqlResponse {
  months: BpaMonths[];
}
