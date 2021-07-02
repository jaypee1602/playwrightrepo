import { components } from './openapi';

type PartnerDTO = components['schemas']['PartnerDTO'];

export interface Partner extends PartnerDTO {
  id?: number;
  type: PartnerType.creditor | PartnerType.debtor;
  name?: string;
  company: string;
  email?: string;
  phone1?: string;
  phone2?: string;
  city?: string;
  street?: string;
  zip?: string;
  taxNo?: string;
  vatId?: string;
  vatId2?: string;
  taxId?: string;
  notes?: string;
  bookingAccountId?: number;
  bankConnections?: BankConnection[];
}

interface BankConnection {
  id: number;
  iban: string;
  preferred: boolean;
  aliasName: string;
}

export enum PartnerType {
  creditor = 'CREDITOR',
  debtor = 'DEBTOR',
  partner = 'PARTNER',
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
      bankConnections: [],
      id: 10003,
    },
    {
      uuid: '84864ea0-8782-4040-b491-e2c0a082c07b',
      created: '2020-03-20T10:39:22Z',
      updated: null,
      name: 'Jack',
      companyName: null,
      vatId: null,
      taxId: null,
      bankConnections: [],
      id: 10004,
    },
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
    bankConnections: [],
    id: 10003,
  };
}
