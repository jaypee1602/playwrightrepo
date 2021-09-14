import { components } from './openapi';

export type TransactionAssignCreate = components['schemas']['TransactionAssignCreateDTO'];

export type TransactionAssign = components['schemas']['TransactionAssign'];

export interface Transaction {
  finApiId: number;
  accountId?: number;
  counterpart: Counterpart;
  category: Category;
  labels: Label[];
  valueDate: string;
  bankBookingDate: string;
  finApiBookingDate: string;
  amount: number;
  purpose: string;
  type: string;
  typeCodeZka: string;
  typeCodeSwift: string;
  sepaPurposeCode: string;
  primanota: string;
  isPotentialDuplicate?: boolean;
  isAdjustingEntry?: boolean;
  isNew?: boolean;
  importDate: string;
  endToEndReference: string;
  compensationAmount: number;
  originalAmount: number;
  differentCreditor: string;
  differentDebtor: string;
  bankTxStatus?: number;
  id: number;
  uuid: string;
  created: string;
  updated: string;
  status?: TransactionStatus;
}

interface Counterpart {
  name: string;
  accountNumber: string;
  iban: string;
  blz: string;
  bic: string;
  bankName: string;
  mandateReference: string;
  customerReference: string;
  creditorId: string;
  debitorId: string;
  id: number;
  uuid: string;
  created: string;
  updated: string;
}

interface Category {
  finApiId: number;
  name: string;
  isCustom: boolean;
  id: number;
  uuid: string;
  created: string;
  updated: string;
}

interface Label {
  finApiId: number;
  name: string;
  id: number;
  uuid: string;
  created: string;
  updated: string;
}

export interface TransactionAugmented extends Transaction {
  refObjectId$: number;
  position?: string;
}

export enum TransactionStatus {
  SYNCHRONIZED = 100,
  MATCHED = 300,
}

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export function generateMockTransactions() {
  return [
    {
      finApiId: 1,
      account: {
        id: 4167,
        uuid: '0164b5e0-1168-4874-b43a-d7e88027f91d',
        created: '2019-10-28',
        updated: null,
        name: 'Testaccount',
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
        refObjectId: 4163,
        workspaceId: 4164,
      },
      counterpart: null,
      category: null,
      labels: [],
      valueDate: '2018-01-01',
      bankBookingDate: '2018-01-02',
      finApiBookingDate: '2018-01-03',
      amount: -99.99,
      purpose: 'Restaurantbesuch',
      type: 'Überweisungsauftrag',
      typeCodeZka: null,
      typeCodeSwift: null,
      sepaPurposeCode: 'OTHR',
      primanota: 'Primanota',
      importDate: '2018-01-01',
      endToEndReference: '001100550526',
      compensationAmount: -1.11,
      originalAmount: -9.99,
      differentCreditor: 'DIFC98450',
      differentDebtor: 'DIFD70204',
      id: 4168,
      uuid: '2671196a-c284-4988-abc4-9bb1ecceaaa2',
      created: '2019-10-28',
      updated: null,
      new: true,
      potentialDuplicate: true,
      adjustingEntry: true,
      status: TransactionStatus.SYNCHRONIZED,
    },
  ];
}
