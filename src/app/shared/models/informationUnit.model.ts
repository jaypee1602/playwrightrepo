import {
  PaymentAccountType,
  LineItem,
  Paging,
  JournalEntry,
  PaymentInstance,
  Partner,
} from '@app/shared/models/index';
import { components } from './openapi';

export type InformationUnitDTO = components['schemas']['InformationUnitDTO'];

export type InformationUnitAccountingDTO = components['schemas']['InformationUnitAccountingDTO'];

export type StatusChanges = components['schemas']['InformationUnitStatusChangeDTO'];

export interface InformationUnit extends InformationUnitDTO {
  paymentAccountType?: PaymentAccountType;
  lineItems?: LineItem[];
  accounting?: Accounting;
  position?: number;
  documentTitle?: string;
  status?: InfoUnitStatusString;
  partnerPrefill?: Partner;
}
export interface InformationUnitsResponse {
  informationUnits?: InformationUnit[];
  pageable?: Paging;
}

export interface DocumentCounts {
  total?: number;
  incomingInvoices?: number;
  outgoingInvoices?: number;
  importantDocuments?: number;
  debitContracts?: number;
  creditContracts?: number;
}
export interface Accounting extends InformationUnitAccountingDTO {
  currency?: string; // this field we added for currency controlling
  preliminaryVatReturnDate: unknown;
}

interface EditBookingInformationUnit extends InformationUnit {
  journalEntries?: JournalEntry[];
}

export interface LoadInfoUnitsParams {
  isHiddenOnUpv?: boolean;
  minStatus?: InfoUnitStatusString;
  maxStatus?: InfoUnitStatusString;
  page?: string | number;
  size?: string | number;
  sort?: string;
  status?: InfoUnitStatusString[];
  category?: string[];
  refObjectId?: number[];
  userId?: string;
  partnerId?: number[];
  financialAssetId?: number | number[];
}

export interface EditBookingDialogData {
  dateType: string;
  date?: string;
  index?: number;
  refObjectId: number;
  journalEntry: JournalEntry;
  disableNextNavigation?: boolean;
  disablePrevNavigation?: boolean;
  paymentInstances: PaymentInstance[];
  informationUnit: EditBookingInformationUnit;
}

export enum InfoUnitStatus {
  CREATED = 0,
  UPLOADED = 50,
  UPLOADED_OCR = 80,
  PRE_ASCERTAINED = 100,
  PRE_ASCERTAINED_OCR = 110,
  PRE_ASCERTAINED_HAS_PARTNER = 150,
  PRE_ASCERTAINED_HAS_PARTNER_OCR = 160,
  ASCERTAINED_PAYMENT_INSTANCES = 250,
  ASCERTAINED = 200,
  ASCERTAINED_OCR = 210,
  ASCERTAINMENT_VALIDATED = 300,
  SERVICE_VALIDATED = 400,
  PAYMENT_APPROVED = 500,
  PAID = 600,
  TO_BE_MATCHED = 650,
  PARTIALLY_MATCHED = 660,
  MATCHED = 675,
  REVIEWED = 700,
  EXPORTED = 800,
}

export enum InfoUnitStatusString {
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
  PAID = 'PAID',
  PARTIALLY_MATCHED = 'PARTIALLY_MATCHED',
  MATCHED = 'MATCHED',
  REVIEWED = 'REVIEWED',
  EXPORTED = 'EXPORTED',
  MAX_STATUS = 'MAX_STATUS',
}

export enum InfoUnitStatusNumber {
  CREATED,
  UPLOADED,
  UPLOADED_OCR,
  PRE_ASCERTAINED,
  PRE_ASCERTAINED_OCR,
  PRE_ASCERTAINED_HAS_PARTNER,
  PRE_ASCERTAINED_HAS_PARTNER_OCR,
  ASCERTAINED,
  ASCERTAINED_OCR,
  ASCERTAINED_PAYMENT_INSTANCES,
  ASCERTAINMENT_VALIDATED,
  SERVICE_VALIDATED,
  PAYMENT_APPROVED,
  PAID,
  PARTIALLY_MATCHED,
  MATCHED,
  REVIEWED,
  EXPORTED,
}

export enum WorkflowStep {
  PRE_ASCERTAINED,
  PRE_ASCERTAINED_HAS_PARTNER,
  ASCERTAINED,
  // ASCERTAINED_PAYMENT_INSTANCES,
  PAYMENT_APPROVED,
}

export function generateMockInfoUnits(): InformationUnit[] {
  return [
    {
      id: 236,
      created: '2019-10-28T11:36:04+01',
      updated: null,
      fileData: null,
      description: null,
      category: null,
      subCategory: null,
      refObjectId: null,
      accounting: {
        partnerAccountingNumber: null,
        dueDate: null,
        serviceType: null,
        serviceDateStart: null,
        serviceDateEnd: null,
        dateOfPayment: null,
        documentDate: null,
        preliminaryVatReturnDate: null,
        totalAmount: null,
      },
      status: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
      paid: false,
      relevantForTaxes: false,
      paused: false,
      invoiceNumber: null,
      partnerId: null,
      matching: {},
      paymentAccountId: null,
      paymentAccountType: null,
      statusChanges: [
        {
          id: 237,
          uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
          created: '2019-10-28T10:36:04Z',
          updated: null,
          executed: null,
          executingUserId: 234,
          changedBySystemEvent: true,
          oldStatus: null,
          newStatus: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
          note: 'FILE_CREATED',
          informationUnitId: 236,
        },
      ],
      costCenter1Id: null,
      costCenter2Id: null,
      processingUserIds: [],
      partnerPrefill: null,
    },
    {
      id: 1,
      created: '2019-10-28T11:36:04+01',
      updated: null,
      fileData: null,
      description: null,
      category: null,
      subCategory: null,
      refObjectId: null,
      accounting: {
        partnerAccountingNumber: null,
        dueDate: null,
        serviceType: null,
        serviceDateStart: null,
        serviceDateEnd: null,
        dateOfPayment: null,
        documentDate: null,
        preliminaryVatReturnDate: null,
        totalAmount: null,
      },
      status: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
      paid: false,
      relevantForTaxes: false,
      paused: false,
      invoiceNumber: null,
      partnerId: null,
      matching: {},
      paymentAccountId: null,
      paymentAccountType: null,
      statusChanges: [
        {
          id: 237,
          uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
          created: '2019-10-28T10:36:04Z',
          updated: null,
          executed: null,
          executingUserId: 234,
          changedBySystemEvent: true,
          oldStatus: null,
          newStatus: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
          note: 'FILE_CREATED',
          informationUnitId: 236,
        },
      ],
      costCenter1Id: null,
      costCenter2Id: null,
      processingUserIds: [],
      partnerPrefill: null,
    },
  ];
}

export function generateMockInfoUnit(): InformationUnit {
  return {
    id: 236,
    created: '2019-10-28T11:36:04+01',
    updated: null,
    fileData: null,
    description: null,
    category: null,
    subCategory: null,
    refObjectId: null,
    accounting: {
      partnerAccountingNumber: null,
      dueDate: null,
      serviceType: null,
      serviceDateStart: null,
      serviceDateEnd: null,
      dateOfPayment: null,
      documentDate: null,
      preliminaryVatReturnDate: null,
      totalAmount: null,
    },
    status: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
    paid: false,
    relevantForTaxes: false,
    paused: false,
    invoiceNumber: null,
    partnerId: null,
    matching: {},
    paymentAccountId: null,
    paymentAccountType: null,
    statusChanges: [
      {
        id: 237,
        uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
        created: '2019-10-28T10:36:04Z',
        updated: null,
        executed: null,
        executingUserId: 234,
        changedBySystemEvent: true,
        oldStatus: null,
        newStatus: InfoUnitStatusString.ASCERTAINMENT_VALIDATED,
        note: 'FILE_CREATED',
        informationUnitId: 236,
      },
    ],
    costCenter1Id: null,
    costCenter2Id: null,
    processingUserIds: [],
    partnerPrefill: null,
  };
}

export enum InfoUnitParamsExceptions {
  status = 'status',
  isHiddenOnUpv = 'isHiddenOnUpv',
}
