import { components } from './openapi';

export type FileData = components['schemas']['S3FileDTO'];

export type InformationUnitCreateDTO = components['schemas']['InformationUnitCreateDTO'];

export interface UploadFileData {
  infoUnitCreateDTO?: InformationUnitCreateDTO;
  file?: File;
}

export interface AfterUploadData {
  success?: boolean;
  error?: Error;
}
