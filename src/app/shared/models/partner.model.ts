import { components } from './openapi';

type PartnerDTO = components['schemas']['PartnerDTO'];

export interface Partner extends PartnerDTO {
  type: PartnerType.creditor | PartnerType.debtor;
  preferredBookingAccountId?: number | string;
}

export enum PartnerType {
  creditor = 'CREDITOR',
  debtor = 'DEBTOR',
  partner = 'PARTNER',
}

export function generateMockPartners(): Partner[] {
  return [
    {
      name: 'Jürgen',
      company: 'company name',
      vatId: null,
      bankConnections: [],
      id: 10003,
      type: PartnerType.debtor,
    },
    {
      name: 'Jack',
      company: 'company name',
      vatId: null,
      bankConnections: [],
      id: 10004,
      type: PartnerType.creditor,
    },
  ];
}

export function generateMockPartner(): Partner {
  return {
    name: 'Jürgen',
    company: 'company name',
    vatId: null,
    bankConnections: [],
    id: 10003,
    type: PartnerType.creditor,
  };
}
