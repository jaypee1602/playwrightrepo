import { PaymentAccountType, LineItem } from '@app/core/models';
import { components } from './openapi';

export type InformationUnitDTO = components['schemas']['InformationUnitDTO'];

export type InformationUnitAccountingDTO = components['schemas']['InformationUnitAccountingDTO'];

export type StatusChanges = components['schemas']['InformationUnitStatusChangeDTO'];

export interface InformationUnit extends InformationUnitDTO {
  paymentAccountType?: PaymentAccountType;
  lineItems?: LineItem[]; // TODO: remove this when lineItems type would be fixed (incorrect lineItemList)
  accounting?: Accounting;
  position?: number;
  documentTitle?: string; // TODO: remove this when this field would be added to the backend
}

export interface Accounting extends InformationUnitAccountingDTO {
  currency?: string; // this field we added for currency controlling
  preliminaryVatReturnDate: unknown; // TODO: fix incompatible types (we got string, but it's object in the openApi schema)
}

export enum InfoUnitStatus {
  CREATED = 0,
  UPLOADED = 50,
  UPLOADED_OCR = 80,
  PRE_ASCERTAINED = 100,
  PRE_ASCERTAINED_OCR = 110,
  PRE_ASCERTAINED_HAS_PARTNER = 150,
  PRE_ASCERTAINED_HAS_PARTNER_OCR = 160,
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

export enum WorkflowStep {
  PRE_ASCERTAINED,
  PRE_ASCERTAINED_HAS_PARTNER,
  ASCERTAINED,
  PAYMENT_APPROVED,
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
