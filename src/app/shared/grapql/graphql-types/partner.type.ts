import { SimpleBankConnection, PageInfo } from '@app/shared/grapql/graphql-types';
import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';

export interface PartnerConnection {
  edges: PartnerEdge[];
  pageInfo: PageInfo;
}

export interface PartnerEdge {
  node: Partner;
  cursor: string;
}

export interface CreatePartnerInput {
  type: PartnerType;
  company: string;
  name: string;
  email: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phone1: string;
  phone2: string;
  taxNo: string;
  vatId: string;
  vatId2: string;
  notes: string;
  bankConnections: [CreateSimpleBankConnection];
}

interface CreateSimpleBankConnection {
  iban: string;
  aliasName: string;
}

export interface Partner {
  id: string;
  bookingAccountId: string;
  company: string;
  type: PartnerType;
  name: string;
  email: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  phone1: string;
  phone2: string;
  taxNo: string;
  vatId: string;
  vatId2: string;
  notes: string;
  bankConnections: SimpleBankConnection[];
}

export enum PartnerType {
  CREDITOR = 'CREDITOR',
  DEBTOR = 'DEBTOR',
}

export interface PartnerSearchInput {
  company: string;
  type: PartnerType;
  orderBy: MatchingOrderBy;
  pageContext: PageContext;
}

enum MatchingOrderBy {
  ID = 'ID',
  STATUS = 'STATUS',
}

export interface PaymentCounterpart {
  id?: string;
  name?: string;
  accountNumber?: string;
  iban?: string;
  blz?: string;
  bic?: string;
  bankName?: string;
  mandateReference?: string;
  customerReference?: string;
}
