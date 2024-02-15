import { createAction, props } from '@ngrx/store';
import { ImportContainer, ImportData } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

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
  props<{ error: HttpErrorResponse }>(),
);

export const CreateImportContainer = createAction(
  '[JournalEntryImportContainers API] Create Import Container',
  props<{
    refObjectId: number;
    importMappingId: number;
    s3FileId: number;
    serviceDateStart: string;
    serviceDateEnd: string;
    name: string;
  }>(),
);

export const CreateImportContainerSuccess = createAction(
  '[JournalEntryImportContainers API] Create Import Container Success',
  props<{ importContainer: ImportContainer }>(),
);

export const CreateImportContainerFail = createAction(
  '[JournalEntryImportContainers API] Create Import Container Fail',
  props<{ error: HttpErrorResponse }>(),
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
  props<{ error: HttpErrorResponse }>(),
);

export const ImportDataLoad = createAction(
  '[JournalEntryImportContainers API] Load Import Data',
  props<{ refObjectId: number; file: File }>(),
);

export const ImportDataLoadSuccess = createAction(
  '[JournalEntryImportContainers API] Load Import Data success',
  props<{ importData: ImportData }>(),
);

export const ImportDataLoadFail = createAction(
  '[JournalEntryImportContainers API] Load Import Data Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const GetImportContainerCsv = createAction(
  '[JournalEntryImportContainers API] Get Journal Entries Import Container CSV',
  props<{ refObjectId: number; id: number }>(),
);

export const GetImportContainerCsvSuccess = createAction(
  '[JournalEntryImportContainers API] Get Journal Entries Import Container CSV Success',
  props<{ csv: string; filename: string }>(),
);

export const GetImportContainerCsvFail = createAction(
  '[JournalEntryImportContainers API] Get Journal Entries Import Container CSV Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const SaveImportContainerCsv = createAction(
  '[Journal Entries API] Save Journal Entries Import Container CSV',
  props<{ journalEntryContainer }>(),
);

export const SaveImportContainerCsvSuccess = createAction(
  '[Journal Entries API] Save Journal Entries Import Container CSV Success',
);

export const SaveImportContainerCsvFail = createAction(
  '[Journal Entries API] Save Journal Entries Import Container CSV Fail',
  props<{ error: HttpErrorResponse }>(),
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
  GetImportContainerCsv,
  GetImportContainerCsvSuccess,
  GetImportContainerCsvFail,
  SaveImportContainerCsv,
  SaveImportContainerCsvSuccess,
  SaveImportContainerCsvFail,
};
