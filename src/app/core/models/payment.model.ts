import { components } from './openapi';

export type Payment = components['schemas']['FinApiPaymentDTO'];

export type BankConnection = components['schemas']['FinApiBankConnectionDTO'];

export interface CallbackData {
  webFormUri: string;
  callbackUuid: string;
}
