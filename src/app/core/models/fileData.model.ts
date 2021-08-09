import { PaymentAccountType } from '@app/core/models/paymentAccount.model';
import { components } from './openapi';

export type S3FileDTO = components['schemas']['S3FileDTO'];

export interface FileData extends S3FileDTO {
  informationUnitId: number; // TODO: remove this when upload would be fixed on backend
}

export interface UploadFileData {
  category: string;
  subCategory: string;
  refObjectId: number;
  file?: File;
  files?: File[];
}

export interface AfterUploadData {
  updateData?: {
    paid: boolean;
    paymentAccountId: number;
    paymentAccountType: PaymentAccountType;
    infoUnitIds: number[];
  };
  success?: boolean;
  error?: Error;
}
