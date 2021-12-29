import { components } from './openapi';

export type Payment = components['schemas']['FinApiPaymentDTO'];

export type BankConnection = components['schemas']['FinApiBankConnectionDTO'];

export type CallbackData = components['schemas']['FinApiNeedsWebFormResponse'];

export type PaymentInstance = components['schemas']['PaymentInstanceDTO'];

export type PaymentPositions = components['schemas']['CreatePaymentPositionDTO'];
