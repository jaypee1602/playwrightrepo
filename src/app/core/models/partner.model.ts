import {Address} from './refObject.model';

export interface Partner {
  id?: number;
  type?: PartnerType.creditor | PartnerType.debtor;
  name?: string;
  companyName?: string;
  vatId?: string;
  taxId?: string;
  bookingAccountId?: number;
  address?: Address;
  bankConnections?: BankConnection[];
}

interface BankConnection {
  id: number;
  iban: string;
  preferred: boolean;
}

export enum PartnerType {
  creditor = 'CREDITOR',
  debtor = 'DEBTOR',
  partner = 'PARTNER'
}

export function generateMockPartners() {
  return [
    {
      uuid: '84864ea0-8782-4040-b491-e2c0a082c07f',
      created: '2020-02-20T10:39:22Z',
      updated: null,
      name: 'Jürgen',
      companyName: null,
      vatId: null,
      taxId: null,
      address: {
        addressLine1: null,
        addressLine2: null,
        city: null,
        zip: null,
        county: null,
        country: null
      },
      bankConnections: [],
      id: 10003
    },
    {
      uuid: '84864ea0-8782-4040-b491-e2c0a082c07b',
      created: '2020-03-20T10:39:22Z',
      updated: null,
      name: 'Jack',
      companyName: null,
      vatId: null,
      taxId: null,
      address: {
        addressLine1: null,
        addressLine2: null,
        city: null,
        zip: null,
        county: null,
        country: null
      },
      bankConnections: [],
      id: 10004
    }
  ];
}

export function generateMockPartner() {
  return {
    uuid: '84864ea0-8782-4040-b491-e2c0a082c07f',
    created: '2020-02-20T10:39:22Z',
    updated: null,
    name: 'Jürgen',
    companyName: null,
    vatId: null,
    taxId: null,
    address: {
      addressLine1: null,
      addressLine2: null,
      city: null,
      zip: null,
      county: null,
      country: null
    },
    bankConnections: [],
    id: 10003
  };
}
