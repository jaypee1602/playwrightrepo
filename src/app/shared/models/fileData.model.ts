import { components } from './openapi';

export type FileData = components['schemas']['S3FileDTO'];

export type InfoUnitCreate = components['schemas']['InformationUnitCreateDTO'];

export interface UploadFileData {
  infoUnitCreateDTO?: InfoUnitCreate;
  file?: File;
  infoUnitId?: number;
}

export interface AfterUploadData {
  success?: boolean;
  error?: Error;
}
