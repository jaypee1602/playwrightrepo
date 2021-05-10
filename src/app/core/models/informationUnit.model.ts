import {
  FileData,
  Accounting,
  PaymentSchedule,
  PaymentExecuted,
  PaymentAccountType,
  LineItem,
} from '@app/core/models';

export interface InformationUnit {
  id: number;
  workspaceId: number;
  created: string;
  updated: string;
  fileData: FileData;
  description: string;
  category: string;
  subCategory: string;
  refObjectId: number;
  accounting: Accounting;
  contract?: Contract;
  status: number;
  paid: boolean;
  relevantForTaxes: boolean;
  hiddenOnUpv?: boolean;
  paused: boolean;
  invoiceNumber: string;
  partnerId: number;
  lineItems?: LineItem[];
  matchings?: Matchings[];
  paymentAccountId: number;
  paymentAccountType?: PaymentAccountType;
  statusChanges: StatusChanges[];
  costCenter1Id: number;
  costCenter2Id: number;
  scheduledPayments?: PaymentSchedule[];
  executedPayments?: PaymentExecuted[];
  processingUserIds: number[];
  notes?: string;
}
export interface Contract {
  latestTerminationDate: string;
  resubmissionDate: string;
  contractNumber: string;
}
export interface StatusChanges {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  executed: string;
  changedBySystemEvent: boolean;
  oldStatus: number;
  newStatus: number;
  note: string;
  executingUserId: number;
  informationUnitId: number;
}
export interface Matchings {
  informationUnitIds?: number[];
  transactionIds?: number[];
  differenceAction?: string;
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
}

export enum InfoUnitMatchingStatus {
  'TO_BE_MATCHED' = 650,
  'PARTIALLY_MATCHED' = 660,
  'MATCHED' = 675,
}

export enum InfoUnitStatus {
  'CREATED' = 0,
  'UPLOADED' = 50,
  'UPLOADED_OCR' = 80,
  'PRE_ASCERTAINED' = 100,
  'PRE_ASCERTAINED_OCR' = 110,
  'PRE_ASCERTAINED_HAS_PARTNER' = 150,
  'ASCERTAINED' = 200,
  'ASCERTAINMENT_VALIDATED' = 300,
  'SERVICE_VALIDATED' = 400,
  'PAYMENT_APPROVED' = 500,
  'PAID' = 600,
  'REVIEWED' = 700,
  'EXPORTED' = 800,
}

export function generateMockInfoUnits(): InformationUnit[] {
  return [
    {
      id: 236,
      workspaceId: 233,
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
        bookingIds: [],
        totalAmount: null,
      },
      status: 300,
      paid: false,
      relevantForTaxes: false,
      paused: false,
      invoiceNumber: null,
      partnerId: null,
      matchings: [],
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
          newStatus: 300,
          note: 'FILE_CREATED',
          informationUnitId: 236,
        },
      ],
      costCenter1Id: null,
      costCenter2Id: null,
      processingUserIds: [],
    },
    {
      id: 1,
      workspaceId: 233,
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
        bookingIds: [],
        totalAmount: null,
      },
      status: 300,
      paid: false,
      relevantForTaxes: false,
      paused: false,
      invoiceNumber: null,
      partnerId: null,
      matchings: [],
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
          newStatus: 300,
          note: 'FILE_CREATED',
          informationUnitId: 236,
        },
      ],
      costCenter1Id: null,
      costCenter2Id: null,
      processingUserIds: [],
    },
  ];
}

export function generateMockInfoUnit(): InformationUnit {
  return {
    id: 236,
    workspaceId: 233,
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
      bookingIds: [],
      totalAmount: null,
    },
    status: 300,
    paid: false,
    relevantForTaxes: false,
    paused: false,
    invoiceNumber: null,
    partnerId: null,
    matchings: [],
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
        newStatus: 300,
        note: 'FILE_CREATED',
        informationUnitId: 236,
      },
    ],
    costCenter1Id: null,
    costCenter2Id: null,
    processingUserIds: [],
  };
}
