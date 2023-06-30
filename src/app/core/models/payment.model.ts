import { components } from './openapi';
import {Pageable} from "@app/core/models/paging.model";
import {InformationUnit} from "@app/core/models/informationUnit.model";

export type Payment = components['schemas']['FinApiPaymentDTO'];

export type PaymentInstance = components['schemas']['PaymentInstanceDTO'];

export type PaymentPositions = components['schemas']['CreatePaymentPositionDTO'];

export type CreatePayment = components['schemas']['CreatePaymentDTO']; // generate API model

export interface PaymentInstanceWithInfoUnit extends PaymentInstance {
  infoUnit: components['schemas']['InformationUnitDTO'];
}

export interface PaymentInstanceResponse {
  paymentInstances?: PaymentInstance[];
  pageable?: Pageable;
}

export interface PaymentsTableFilter {
  page?: number,
  size?: number,
  status?: string | string[],
  refObjectId?: number,
  sortProperty?: string,
  sortDirection?: string,
}

export enum PaymentInstanceTypes {
  SCHEDULED = 'SCHEDULED',
  REGULAR = 'REGULAR',
}
