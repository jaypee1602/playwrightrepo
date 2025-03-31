import { Categories, InfoUnitStatusString } from '@app/shared/models';
import { PageInfo, Partner } from '@app/shared/grapql/graphql-types/index';

export interface DocumentInterface {
  id: string;
  category: Categories;
  status: InfoUnitStatusString;
  partnerId: string;
  unitId: string;
  relevantForTaxes: boolean;
  previouslyPaid: boolean;
  cashBookId: string;
  bankAccountId: string;
  invoiceNumber: string;
  contractNumber: string;

  partner: Partner;
}

export interface UpdateDocumentInput {
  id: string;
  category?: DocumentCategory;
  status?: DocumentStatus;
  partnerId?: string;
  unitId?: string;
  paid?: boolean;
  financialAsset?: string;
  boostsValue?: boolean;
  dueDate?: Date;
  approved?: boolean;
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

export enum DocumentStatus {
  MIN_STATUS = 'MIN_STATUS',
  CREATED = 'CREATED',
  UPLOADED = 'UPLOADED',
  PRE_ASCERTAINED = 'PRE_ASCERTAINED',
  PRE_ASCERTAINED_OCR = 'PRE_ASCERTAINED_OCR',
  PRE_ASCERTAINED_HAS_PARTNER = 'PRE_ASCERTAINED_HAS_PARTNER',
  PRE_ASCERTAINED_HAS_PARTNER_OCR = 'PRE_ASCERTAINED_HAS_PARTNER_OCR',
  ASCERTAINED = 'ASCERTAINED',
  ASCERTAINED_PAYMENT_INSTANCES = 'ASCERTAINED_PAYMENT_INSTANCES',
  ASCERTAINMENT_VALIDATED = 'ASCERTAINMENT_VALIDATED',
  SERVICE_VALIDATED = 'SERVICE_VALIDATED',
  PAYMENT_APPROVED = 'PAYMENT_APPROVED',
  IN_PAYMENT = 'IN_PAYMENT',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  PAID = 'PAID',
  MATCHED = 'MATCHED',
  REVIEWED = 'REVIEWED',
  EXPORTED = 'EXPORTED',
  MAX_STATUS = 'MAX_STATUS',
}
