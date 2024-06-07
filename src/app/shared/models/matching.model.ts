import { components } from './openapi';
import { PaymentInstance } from './payment.model';

export type Matching = components['schemas']['Matching'] & { paymentInstances?: PaymentInstance[] };
