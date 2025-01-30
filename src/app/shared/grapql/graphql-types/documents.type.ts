import { Categories, InfoUnitStatusString } from '@app/shared/models';
import { PageInfo, Partner } from '@app/shared/grapql/graphql-types/index';

export interface DocumentInterface {
  id: string | number;
  category: Categories;
  status: InfoUnitStatusString;
  partnerId: string | number;
  unitId: string | number;
  relevantForTaxes: boolean;
  previouslyPaid: boolean;
  cashBookId: string | number;
  bankAccountId: string | number;
  invoiceNumber: string;
  contractNumber: string;

  partner: Partner;
}

export interface DocumentConnection {
  edges: DocumentEdge[];
  pageInfo: PageInfo;
}

export interface DocumentEdge {
  node: DocumentInterface;
  cursor: string;
}

export interface DocumentCounts {
  total: number;
  incomingInvoices: number;
  outgoingInvoices: number;
  debitContracts: number;
  creditContracts: number;
  importantDocuments: number;
}

export enum DocumentCategory {
  UPLOADED = 'UPLOADED',
  INCOMING_INVOICE = 'INCOMING_INVOICE',
  OUTGOING_INVOICE = 'OUTGOING_INVOICE',
  REVENUE_CONTRACT = 'REVENUE_CONTRACT',
  COST_CONTRACT = 'COST_CONTRACT',
  IMPORTANT_DOCUMENT = 'IMPORTANT_DOCUMENT',
}
