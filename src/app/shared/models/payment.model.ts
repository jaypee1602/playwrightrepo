import { Paging } from '@app/shared/models/paging.model';
import { JournalEntry } from '@app/shared/models/journalEntry.model';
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
  informationUnitId?: number;
  partner?: components['schemas']['PartnerDTO'];
}
export interface PaymentInstanceResponse {
  paymentInstances?: PaymentInstance[];
  pageable?: Paging;
}

export interface PaymentsTableFilter {
  page?: number;
  size?: number;
  status?: string | string[];
  refObjectId?: number;
  sortProperty?: string;
  sortDirection?: string;
  dueDateMonth?: string;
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
  paymentInstanceStatus?: string;
  totalDueAmount?: number;
  paymentInstanceStatus?: string;
}
