import { createAction, props } from '@ngrx/store';
import { ImportMapping } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const ImportMappingsLoad = createAction(
  '[ImportMappings API] Load Import Mappings',
  props<{ refObjectId: number }>(),
);

export const ImportMappingsLoadSuccess = createAction(
  '[ImportMappings API] Load Import Mappings success',
  props<{ importMappings: ImportMapping[] }>(),
);

export const ImportMappingsLoadFail = createAction(
  '[ImportMappings API] Load Import Mappings Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateImportMapping = createAction(
  '[ImportMappings API] Create Import Mapping',
  props<{ importMapping: Partial<ImportMapping> }>(),
);

export const CreateImportMappingSuccess = createAction(
  '[ImportMappings API] Create Import Mapping Success',
  props<{ importMapping: ImportMapping }>(),
);

export const CreateImportMappingFail = createAction(
  '[ImportMappings API] Create Import Mapping Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteImportMapping = createAction(
  '[ImportMappings API] Delete Import Mapping',
  props<{ id: number; refObjectId: number }>(),
);

export const DeleteImportMappingSuccess = createAction(
  '[ImportMappings API] Delete Import Mapping Success',
  props<{ id: number }>(),
);

export const DeleteImportMappingFail = createAction(
  '[ImportMappings API] Delete Import Mapping Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateImportMappingAndContainer = createAction(
  '[ImportMappings/JournalEntryImportContainers APIs] Create Import Mapping And Container',
  props<{
    refObjectId: number;
    importMapping: Partial<ImportMapping>;
    s3FileId?: number;
    serviceDateStart: string;
    serviceDateEnd: string;
    name: string;
  }>(),
);

export const ImportMappingsActions = {
  ImportMappingsLoad,
  ImportMappingsLoadSuccess,
  ImportMappingsLoadFail,
  CreateImportMapping,
  CreateImportMappingSuccess,
  CreateImportMappingFail,
  DeleteImportMapping,
  DeleteImportMappingSuccess,
  DeleteImportMappingFail,
  CreateImportMappingAndContainer,
};
