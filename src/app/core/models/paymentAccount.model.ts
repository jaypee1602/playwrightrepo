export interface PaymentAccountInterface {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  currency: string;
  name: string;
  accountType: string;
  refObjectId: number;
}
export interface PaymentAccount extends PaymentAccountInterface {
  workspaceId: number;
  finApiId: number;
  accountNumber: string;
  subNumber: string;
  iban: string;
  bic: string;
  type: string;
  balance: number;
  overdraft: number;
  overdraftLimit: number;
  availableFunds: number;
  new: boolean;
}

export function generateMockPaymentAccounts(): PaymentAccount[] {
  return [
    {
      accountType: 'bankAccount',
      id: 1,
      uuid: '39d47b6f-f32e-48a9-aa4d-b6b54d272613',
      created: '2019-11-20T12:16:45Z',
      updated: null,
      name: 'Testaccount',
      finApiId: 1,
      accountNumber: '1',
      subNumber: '2',
      iban: 'DE89370400440532013000',
      bic: 'asdf',
      currency: 'EUR',
      type: 'Checking',
      balance: 99.99,
      overdraft: 99.99,
      overdraftLimit: 99.99,
      availableFunds: 99.99,
      new: true,
      workspaceId: 1,
      refObjectId: 12,
    },
    {
      accountType: 'bankAccount',
      id: 1536,
      uuid: '334b19a8-e2cc-422b-8139-0973924b3bb0',
      created: '2019-10-28T10:36:15Z',
      updated: null,
      name: 'Testaccount2',
      finApiId: 1,
      accountNumber: '12345678',
      subNumber: '1234',
      iban: 'DE89370400440532013000',
      bic: 'asdf',
      currency: 'EUR',
      type: 'Checking',
      balance: 91.99,
      overdraft: 92.99,
      overdraftLimit: 93.99,
      availableFunds: 94.99,
      new: true,
      refObjectId: 1532,
      workspaceId: 1533
    }
  ];
}

export function generateMockPaymentAccount(): PaymentAccount {
  return {
    accountType: 'bankAccount',
    id: 1536,
    uuid: '334b19a8-e2cc-422b-8139-0973924b3bb0',
    created: '2019-10-28T10:36:15Z',
    updated: null,
    name: 'Testaccount2',
    finApiId: 1,
    accountNumber: '12345678',
    subNumber: '1234',
    iban: 'DE89370400440532013000',
    bic: 'asdf',
    currency: 'EUR',
    type: 'Checking',
    balance: 91.99,
    overdraft: 92.99,
    overdraftLimit: 93.99,
    availableFunds: 94.99,
    new: true,
    refObjectId: 1532,
    workspaceId: 1533
  };
}
