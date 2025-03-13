import { PaymentInstance } from '@app/shared/models/payment.model';
import { components } from './openapi';
import { Position } from './position.model';

export type JournalEntryDTO = components['schemas']['JournalEntryDTO'];

export interface JournalEntry extends JournalEntryDTO {
  debitPositions: Position[];
  creditPositions: Position[];
  preliminaryVatReturnDate: unknown;
  sourceType: JournalEntrySourceType;
  isRecurring?: boolean;
  informationUnitId?: number;
  netAmount?: number;
  lineItemValues?: JournalEntryLineItems;
  paymentInstance?: PaymentInstance;
  paymentInstanceGroupId?: number;
  paymentInstanceType?: string;
  taxType?: string;
  vatType?: string;
  netto?: number;
  konto?: number;
  gegenKonto?: number;
  taxBookingAccountId?: string;
  ust?: string;
  betrag?: string | number;
  totalDueAmount?: number;
}

export interface JournalEntryLineItems {
  gross?: number;
  net?: number;
  taxAmount?: number;
}

export enum JournalEntrySourceType {
  MANUAL_BOOKING = 'MANUAL_BOOKING',
  UPV = 'UPV',
  MATCHING = 'MATCHING',
  IMPORT = 'IMPORT',
  TX_ASSIGN = 'TX_ASSIGN',
}

export interface JournalEntryAccounting {
  currency?: string;
  dueDate?: string;
  documentDate?: string;
  serviceDateStart?: string;
  serviceDateEnd?: string;
  preliminaryVatReturnDate?: {
    year: string;
    month: string;
  };
}

export enum JournalEntryStatus {
  CREATED = 'CREATED',
  REVIEWED = 'REVIEWED',
  EXPORTED = 'EXPORTED',
  PAID = 'PAID',
  APPROVED = 'APPROVED',
}

export enum DateTypes {
  serviceDateStart = 'serviceDateStart',
  preliminaryVatReturnDate = 'preliminaryVatReturnDate',
  bookingDate = 'bookingDate',
  documentDate = 'documentDate',
}
export enum DateTypesGraphQL {
  serviceDateStart = 'SERVICE_DATE',
  preliminaryVatReturnDate = 'USTVA_DATE',
  bookingDate = 'BOOKING_DATE',
  documentDate = 'DOCUMENT_DATE',
}

export type Month =
  | 'JANUARY'
  | 'FEBRUARY'
  | 'MARCH'
  | 'APRIL'
  | 'MAY'
  | 'JUNE'
  | 'JULY'
  | 'AUGUST'
  | 'SEPTEMBER'
  | 'OCTOBER'
  | 'NOVEMBER'
  | 'DECEMBER';

interface MockPositions {
  amount: number;
  created: string;
  id: number;
  credit: boolean;
  uuid: string;
  updated: null;
  bookingAccountId: number;
  value: number;
}

export function generateMockJournalEntry(sourceType: JournalEntrySourceType = JournalEntrySourceType.UPV): {
  documentDate: null;
  preliminaryVatReturnDate: null;
  debitPositions: MockPositions[];
  informationUnitId: number;
  serviceDateStart: string;
  created: string;
  creditPositions: MockPositions[];
  uuid: string;
  costCenter1Id: null;
  costCenter2Id: null;
  lineItemValues: { gross: number; net: number; taxAmount: number };
  sourceType: JournalEntrySourceType;
  refObjectId: number;
  currency: string;
  id: number;
  updated: null;
  serviceDateEnd: null;
} {
  return {
    id: 275,
    uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
    sourceType,
    created: '2019-10-28T10:37:04Z',
    updated: null,
    documentDate: null,
    costCenter1Id: null,
    costCenter2Id: null,
    serviceDateStart: '2019-08-30',
    serviceDateEnd: null,
    debitPositions: [
      {
        id: 276,
        uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        bookingAccountId: 100,
        amount: 100,
        value: -100,
      },
      {
        id: 277,
        uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: false,
        bookingAccountId: 1020,
        amount: 19,
        value: -19,
      },
    ],
    creditPositions: [
      {
        id: 278,
        uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
        created: '2019-10-28T10:37:04Z',
        updated: null,
        credit: true,
        bookingAccountId: 100,
        amount: 119,
        value: 119,
      },
    ],
    preliminaryVatReturnDate: null,
    currency: 'EUR',
    refObjectId: 269,
    informationUnitId: 270,
    lineItemValues: {
      gross: 100,
      net: 100,
      taxAmount: 10,
    },
  };
}

export function generateMockJournalEntries(sourceType: JournalEntrySourceType = JournalEntrySourceType.UPV): {
  documentDate: null;
  preliminaryVatReturnDate: null;
  debitPositions: MockPositions[];
  informationUnitId: number;
  serviceDateStart: string;
  created: string;
  creditPositions: MockPositions[];
  uuid: string;
  costCenter1Id: null;
  costCenter2Id: null;
  lineItemValues: { gross: number; net: number; taxAmount: number };
  sourceType: JournalEntrySourceType;
  refObjectId: number;
  currency: string;
  id: number;
  updated: null;
  serviceDateEnd: null;
}[] {
  return [
    {
      id: 275,
      sourceType,
      uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      documentDate: null,
      costCenter1Id: null,
      costCenter2Id: null,
      serviceDateStart: '2019-08-30',
      serviceDateEnd: null,
      debitPositions: [
        {
          id: 276,
          uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: false,
          bookingAccountId: 100,
          amount: 100,
          value: -100,
        },
        {
          id: 277,
          uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: false,
          bookingAccountId: 1020,
          amount: 19,
          value: -19,
        },
      ],
      creditPositions: [
        {
          id: 278,
          uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: true,
          bookingAccountId: 100,
          amount: 119,
          value: 119,
        },
      ],
      preliminaryVatReturnDate: null,
      currency: 'EUR',
      refObjectId: 269,
      informationUnitId: 270,
      lineItemValues: {
        gross: 100,
        net: 100,
        taxAmount: 10,
      },
    },
    {
      id: 276,
      sourceType,
      uuid: 'c82d471e-0bca-4afd-b406-785e23645abc',
      created: '2019-10-28T10:37:04Z',
      updated: null,
      documentDate: null,
      costCenter1Id: null,
      costCenter2Id: null,
      serviceDateStart: '2019-08-30',
      serviceDateEnd: null,
      debitPositions: [
        {
          id: 276,
          uuid: '496e67b7-335e-430e-a628-9c5b73488dea',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: false,
          bookingAccountId: 1200,
          amount: 100,
          value: -100,
        },
        {
          id: 277,
          uuid: '39354b8a-6582-4bb5-b166-331b67d53dd8',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: false,
          bookingAccountId: 1200,
          amount: 19,
          value: -19,
        },
      ],
      creditPositions: [
        {
          id: 278,
          uuid: 'b9a3efc4-b8f7-4dab-8388-42a00418e2b4',
          created: '2019-10-28T10:37:04Z',
          updated: null,
          credit: true,
          bookingAccountId: 100,
          amount: 119,
          value: 119,
        },
      ],
      preliminaryVatReturnDate: null,
      currency: 'EUR',
      refObjectId: 269,
      informationUnitId: 270,
      lineItemValues: {
        gross: 100,
        net: 100,
        taxAmount: 10,
      },
    },
  ];
}
