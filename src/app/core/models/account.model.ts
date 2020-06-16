import { BalanceSheetItem } from './balanceSheet.model';

export interface Account {
  id: number;
  accountNumber?: number;
  aliasName?: string;
  automatic?: boolean;
  balanceSheetItem: BalanceSheetItem;
  created: string;
  updated?: string;
  name: string;
  upvAccount?: boolean;
  upvAlias?: string;
  uuid?: string;
  aliasAccountNumber?: number;
  // value and label fields added for handling tax accounts percents
  value?: number;
  label?: string;
}

export function generateMockAccount(): Account {
  return {
    id: 391,
    uuid: 'fcd443f8-9c26-4849-ac6c-b74eb17a20ee',
    created: '2019-10-28T10:37:07Z',
    updated: null,
    name: 'test3',
    accountNumber: 1600,
    aliasName: null,
    aliasAccountNumber: null,
    automatic: null,
    upvAccount: null,
    upvAlias: null,
    balanceSheetItem: {
      name: 'FaLL',
      accounts: [],
      refObjectId: 386,
      id: 388,
      uuid: 'fa3c62a6-ed36-409a-ac08-82c581f74952',
      created: '2019-10-28T10:37:07Z',
      updated: null
    }
  };
}

export function generateMockAccounts(): Account[] {
  return [
    {
      id: 24472,
      uuid: '8f61f409-eec0-4fd9-bd72-7ea9e62572fd',
      created: '2019-10-28T10:35:21Z',
      updated: null,
      name: 'Kreditoren',
      accountNumber: 70001,
      aliasName: null,
      aliasAccountNumber: null,
      automatic: null,
      upvAccount: null,
      upvAlias: null,
      balanceSheetItem: {
        name: 'foobar',
        accounts: [],
        refObjectId: 24470,
        id: 24471,
        uuid: 'c44775e9-4e10-4575-a116-621fe79c6981',
        created: '2019-10-28T10:35:21Z',
        updated: null
      }
    }, {
      id: 24474,
      uuid: '3aed85bf-6c1a-4b7e-acb4-e31b7204f34e',
      created: '2019-10-28T10:35:21Z',
      updated: null,
      name: 'Debitoren',
      accountNumber: 100001,
      aliasName: null,
      aliasAccountNumber: null,
      automatic: null,
      upvAccount: null,
      upvAlias: null,
      balanceSheetItem: {
        name: 'foobar2',
        accounts: [],
        refObjectId: 24470,
        id: 24473,
        uuid: 'eb62f030-5dea-4c9d-84ae-09ff751dfe5d',
        created: '2019-10-28T10:35:21Z',
        updated: null
      }
    }
  ];
}
