import { createAction, props } from '@ngrx/store';
import { ImportContainer, ImportData } from '@app/core/models';

export const ImportContainersLoad = createAction(
  '[JournalEntryImportContainers API] Load Import Containers',
  props<{ refObjectId: number }>(),
);

export const ImportContainersLoadSuccess = createAction(
  '[JournalEntryImportContainers API] Load Import Containers success',
  props<{ importContainers: ImportContainer[] }>(),
);

export const ImportContainersLoadFail = createAction(
  '[JournalEntryImportContainers API] Load Import Containers Fail',
  props<{ error: any }>(),
);

export const CreateImportContainer = createAction(
  '[JournalEntryImportContainers API] Create Import Container',
  props<{ refObjectId: number; importMappingId: number; s3FileId: number }>(),
);

export const CreateImportContainerSuccess = createAction(
  '[JournalEntryImportContainers API] Create Import Container Success',
  props<{ importContainer: ImportContainer }>(),
);

export const CreateImportContainerFail = createAction(
  '[JournalEntryImportContainers API] Create Import Container Fail',
  props<{ error: any }>(),
);

export const DeleteImportContainer = createAction(
  '[JournalEntryImportContainers API] Delete Import Container',
  props<{ id: number; refObjectId: number }>(),
);

export const DeleteImportContainerSuccess = createAction(
  '[JournalEntryImportContainers API] Delete Import Container Success',
  props<{ id: number }>(),
);

export const DeleteImportContainerFail = createAction(
  '[JournalEntryImportContainers API] Delete Import Container Fail',
  props<{ error: any }>(),
);

export const ImportDataLoad = createAction(
  '[JournalEntryImportContainers API] Load Import Data',
  props<{ file: File }>(),
);

export const ImportDataLoadSuccess = createAction(
  '[JournalEntryImportContainers API] Load Import Data success',
  props<{ importData: ImportData }>(),
);

export const ImportDataLoadFail = createAction(
  '[JournalEntryImportContainers API] Load Import Data Fail',
  props<{ error: any }>(),
);

export const ImportContainersActions = {
  ImportContainersLoad,
  ImportContainersLoadSuccess,
  ImportContainersLoadFail,
  CreateImportContainer,
  CreateImportContainerSuccess,
  CreateImportContainerFail,
  DeleteImportContainer,
  DeleteImportContainerSuccess,
  DeleteImportContainerFail,
  ImportDataLoad,
  ImportDataLoadSuccess,
  ImportDataLoadFail,
};
