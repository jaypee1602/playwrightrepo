import { components } from '@app/shared/models/openapi';

export type BankDTO = components['schemas']['SimpleBankConnectionDTO'];

interface UpdateResponse {
  message: string;
  errors: Error[];
}

export interface RefreshBankConnection {
  updateSuccessfulResponsesMap: UpdateResponse[];
}

export enum BankImport {
  success = 'success',
  fail = 'fail',
}

export enum EnumBankType {
  Checking = 'Checking',
  Security = 'Security',
}
