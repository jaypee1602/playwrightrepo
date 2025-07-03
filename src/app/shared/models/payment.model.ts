import { JournalEntry } from '@app/shared/models/journalEntry.model';
import { Paging } from '@app/shared/models/paging.model';
import { DocumentInterface, PaymentInstanceFinancialAccounting } from '../grapql/graphql-types';
import { components } from './openapi';

export type Payment = components['schemas']['FinApiPaymentDTO'];

export type PaymentInstanceOenApi = components['schemas']['PaymentInstanceDTO'];

export type PaymentPositions = components['schemas']['CreatePaymentPositionDTO'];

export type CreatePayment = components['schemas']['CreatePaymentDTO']; // generate API model

export interface PaymentInstanceWithInfoUnit extends PaymentInstance {
  infoUnit: components['schemas']['InformationUnitDTO'];
}

export interface PaymentInstance extends PaymentInstanceOenApi {
  informationUnitCategory?: string;
  documentId?: number;
  informationUnitId?: number;
  document?: DocumentInterface;
  executionDateTime?: string;
  financialAccounting?: PaymentInstanceFinancialAccounting;
  partner?: components['schemas']['PartnerDTO'];
  period?: string;
  partnerId?: number;
  journalEntries?: JournalEntry[];
  bankAccountId?: string;
}

export interface PaymentInstanceResponse {
  paymentInstances?: PaymentInstance[];
  pageable?: Paging;
}

export interface PaymentsTableFilter {
  piPage?: number;
  piSize?: number;
  piStatus?: string | string[];
  piRefObjectId?: number;
  piSortProperty?: string;
  piSortDirection?: string;
  piDueDateMonth?: string;
  piPartnerIds?: string[];
  piCategoryIds?: string[];
  piDocumentInvoiceNumber?: string;
  piTotalDueAmount?: number;
  piActive?: string;
  piDirection?: string;
  piCursor?: string;
  piPageType?: string;
  unitId?: string;
}

export enum PaymentInstanceTypes {
  SCHEDULED = 'SCHEDULED',
  REGULAR = 'REGULAR',
}

export interface ScheduledPayment {
  $amount?: number;
  $newDate?: string;
  $newValue?: JournalEntry[];
  $isChanged?: boolean;
  executionDateTime?: string;
  journalEntries?: JournalEntry[];
  totalDueAmount?: number;
  paymentInstanceStatus?: string;
}

export enum PaymentInstanceStatusString {
  CREATED = 'CREATED',
  SERVICE_VALIDATED = 'SERVICE_VALIDATED',
  PAYMENT_APPROVED = 'PAYMENT_APPROVED',
  IN_PAYMENT = 'IN_PAYMENT',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  PAID = 'PAID',
  PARTIALLY_MATCHED = 'PARTIALLY_MATCHED',
  MATCHED = 'MATCHED',
}

export enum PaymentInstanceStatusNumber {
  CREATED,
  SERVICE_VALIDATED,
  PAYMENT_APPROVED,
  IN_PAYMENT,
  PAYMENT_FAILED,
  PAID,
  PARTIALLY_MATCHED,
  MATCHED,
}

export enum BookingReviewFilterStatus {
  CREATED = 'CREATED',
  REVIEWED = 'REVIEWED',
  EXPORTED = 'EXPORTED',
}
