import { Account } from '@app/core/models/account.model';

export interface TotalsDescriptor {
  categoryName: string;
  totalAmount: number;
  monthlyAmounts: {
    [key: string]: number;
  };
  accountNumber: number;
  children?: TotalsDescriptor[];
  displayName?: string; // added for handling unique name
  position?: number;
}

export interface AccountTotalsDescriptor {
  accountName?: string;
  accountNumber: number;
  categoryName: string;
  totalAmount: number;
  monthlyAmounts: {
    [key: string]: number;
  };
  currency?: string;
  displayName?: string; // added for handling unique name
  position?: number;
}

export enum NodeTypeIds {
  RefEnterprise = 'REF_ENTERPRISE',
  RefPerson = 'REF_PERSON',
  RefEstate = 'REF_ESTATE',
}

export interface Address {
  addressLine1: string;
  addressLine2: string;
  city: string;
  zip: string;
  county: string;
  country: string;
}

export interface RefObject {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  nodeType: string;
  accountingSystem: {
    accountIds: number[];
    balanceSheetItemIds?: number[];
  };
  bankAccountIds?: number[];
  cashBookIds?: number[];
  datevMandatorNumber?: string;
  description: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  address?: Address;
  parentIds?: number[];
  childrenIds?: number[];
  bookingIds?: number[];
  workspaceId: number;
  paymentAccountIds?: number[];
  taxId?: string;
  vatId?: string;
  registeredOffice?: string;
  formOfOrganisation?: string;
  deductibleInputVAT?: boolean;
  bookingAccounts?: Account[];
  taxAccounts?: Account[];
  consultantNumber?: number;
  inputTaxDeductionQuotas?: { [key: string]: number };
  clientNumber?: number;
}

export interface RefObjectsChart {
  links: {
    id: string;
    source: string;
    target: string;
  }[];
  nodes: {
    id: string;
    label: string;
    type: NodeTypeIds;
  }[];
}

export function generateMockRefObjects(): RefObject[] {
  return [
    {
      id: 12850,
      uuid: '3af0d725-eab7-446b-bae8-f49952c4ea7d',
      created: '2019-10-28T11:33:41+01',
      updated: '2019-10-28T11:33:41+01',
      nodeType: 'REF_ROOT',
      accountingSystem: {
        accountIds: [],
        balanceSheetItemIds: [],
      },
      datevMandatorNumber: null,
      description: null,
      parentIds: [],
      childrenIds: [],
      bookingIds: [],
      workspaceId: 12851,
    },
    {
      id: 11565,
      uuid: '6105cb8c-b746-4340-a1a3-d7d841b26962',
      created: '2019-10-28T11:33:32+01',
      updated: null,
      nodeType: 'REF_PERSON',
      accountingSystem: {
        accountIds: [11567, 11568, 11569],
        balanceSheetItemIds: [11566, 11575, 11577],
      },
      datevMandatorNumber: null,
      description: null,
      firstName: 'B',
      lastName: 'K',
      address: {
        addressLine1: 'BStr. 6-10',
        addressLine2: 'foo',
        city: 'Frankfurt',
        zip: '60311',
        county: 'Hessen',
        country: 'Germany',
      },
      taxId: 'psidg333',
      parentIds: [11561],
      childrenIds: [],
      bookingIds: [],
      paymentAccountIds: [],
      workspaceId: 11562,
    },
  ];
}

export function generateMockRefObject(): RefObject {
  return {
    id: 11565,
    uuid: '6105cb8c-b746-4340-a1a3-d7d841b26962',
    created: '2019-10-28T11:33:32+01',
    updated: null,
    nodeType: 'REF_PERSON',
    accountingSystem: {
      accountIds: [11567, 11568, 11569],
      balanceSheetItemIds: [11566, 11575, 11577],
    },
    datevMandatorNumber: null,
    description: null,
    firstName: 'B',
    lastName: 'K',
    address: {
      addressLine1: 'BStr. 6-10',
      addressLine2: 'foo',
      city: 'Frankfurt',
      zip: '60311',
      county: 'Hessen',
      country: 'Germany',
    },
    taxId: 'psidg333',
    parentIds: [11561],
    childrenIds: [],
    bookingIds: [],
    paymentAccountIds: [],
    workspaceId: 11562,
  };
}
