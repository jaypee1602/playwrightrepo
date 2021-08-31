import { components } from './openapi';

export type Payment = components['schemas']['FinApiPaymentDTO'];

export type BankConnection = components['schemas']['FinApiBankConnectionDTO'];

export type CallbackData = components['schemas']['FinApiNeedsWebFormResponse'];
