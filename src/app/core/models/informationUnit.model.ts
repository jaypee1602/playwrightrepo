import {FileData, Accounting, PaymentSchedule, PaymentExecuted, TxInfoUnitMatchings, PaymentAccountType} from '@app/core/models';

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
  status: number;
  paid: boolean;
  relevantForTaxes: boolean;
  paused: boolean;
  invoiceNumber: string;
  partnerId: number;
  txInfoUnitMatchings: TxInfoUnitMatchings[];
  paymentAccountId: number;
  paymentAccountType?: PaymentAccountType;
  statusChanges: any[];
  costCenter1Id: number;
  costCenter2Id: number;
  scheduledPayments?: PaymentSchedule[];
  executedPayments?: PaymentExecuted[];
  processingUserIds: number[];
}

export function generateMockInfoUnits(): InformationUnit[] {
  return [{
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
      totalAmount: null
    },
    status: 300,
    paid: false,
    relevantForTaxes: false,
    paused: false,
    invoiceNumber: null,
    partnerId: null,
    txInfoUnitMatchings: [],
    paymentAccountId: null,
    paymentAccountType: null,
    statusChanges: [{
      id: 237,
      uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
      created: '2019-10-28T10:36:04Z',
      updated: null,
      executed: null,
      executingUser: 234,
      changedBySystemEvent: true,
      oldStatus: null,
      newStatus: 300,
      note: 'FILE_CREATED',
      informationUnitId: 236
    }],
    costCenter1Id: null,
    costCenter2Id: null,
    processingUserIds: []
  }, {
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
      totalAmount: null
    },
    status: 300,
    paid: false,
    relevantForTaxes: false,
    paused: false,
    invoiceNumber: null,
    partnerId: null,
    txInfoUnitMatchings: [],
    paymentAccountId: null,
    paymentAccountType: null,
    statusChanges: [{
      id: 237,
      uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
      created: '2019-10-28T10:36:04Z',
      updated: null,
      executed: null,
      executingUser: 234,
      changedBySystemEvent: true,
      oldStatus: null,
      newStatus: 300,
      note: 'FILE_CREATED',
      informationUnitId: 236
    }],
    costCenter1Id: null,
    costCenter2Id: null,
    processingUserIds: []
  }];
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
      totalAmount: null
    },
    status: 300,
    paid: false,
    relevantForTaxes: false,
    paused: false,
    invoiceNumber: null,
    partnerId: null,
    txInfoUnitMatchings: [],
    paymentAccountId: null,
    paymentAccountType: null,
    statusChanges: [{
      id: 237,
      uuid: 'f133a11a-ceca-402b-9f58-0e1dcea5711d',
      created: '2019-10-28T10:36:04Z',
      updated: null,
      executed: null,
      executingUser: 234,
      changedBySystemEvent: true,
      oldStatus: null,
      newStatus: 300,
      note: 'FILE_CREATED',
      informationUnitId: 236
    }],
    costCenter1Id: null,
    costCenter2Id: null,
    processingUserIds: []
  };
}
