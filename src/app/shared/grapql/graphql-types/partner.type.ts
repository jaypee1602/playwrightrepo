import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';
import { SimpleBankConnection, PageInfo } from '@app/shared/grapql/graphql-types';

export interface PartnerConnection {
  edges: PartnerEdge[];
  pageInfo: PageInfo;
}

export interface PartnerEdge {
  node: Partner;
  cursor: string;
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
