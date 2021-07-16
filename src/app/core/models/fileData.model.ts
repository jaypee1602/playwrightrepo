import { PaymentAccountType } from '@app/core/models/paymentAccount.model';

export interface FileData {
  id: number;
  workspaceId: number;
  fileName: string;
  contentType: string;
  originalFileName: string;
  informationUnitId: number;
  createdByUserId: number;
  source: string;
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
