import { Account } from '@app/core/models';
import { components } from './openapi';

type RefObjectDTO = components['schemas']['RefObjectDTO'];

type RefPerson = components['schemas']['RefPerson'];

type RefEnterprise = components['schemas']['RefEnterprise'];

type RefEstate = components['schemas']['RefEstate'];

export type RefObjectType = RefObjectDTO & RefPerson & RefEnterprise & RefEstate;

export interface RefObject extends RefObjectType {
  bookingAccounts?: Account[];
  nodeType?: NodeTypeIds;
  startAccountingFrom?: string; // TODO: remove it after openApi generation
}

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

export type AccountAmountType =
  | 'amountCalculations'
  | 'nonApprovedAmountCalculations'
  | 'paidAmountCalculations';

export type AccountAmountsCalculation = Record<AccountAmountType, AccountTotalsDescriptor[]>;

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
      nodeType: NodeTypeIds.RefPerson,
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
      nodeType: NodeTypeIds.RefPerson,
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
    nodeType: NodeTypeIds.RefPerson,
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
    workspaceId: 11562,
  };
}
