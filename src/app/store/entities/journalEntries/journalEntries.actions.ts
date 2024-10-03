import { createAction, props } from '@ngrx/store';
import { JournalEntryExportContainer, JournalEntry, Paging } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const JournalEntriesLoadPaginated = createAction(
  '[Journal Entries API] Load Paginated JournalEntries',
  props<{
    infoUnitId?: number;
    refObjectId?: number;
    page?: number;
    size?: number;
    date?: string;
    dateType?: string;
    clearGroup?: boolean;
    statuses?: string[];
    sourceType?: string;
  }>(),
);

export const JournalEntriesLoadPaginatedSuccess = createAction(
  '[Journal Entries API] Load JournalEntries Paginated Success',
  props<{
    journalEntries: JournalEntry[];
    pageable?: Paging;
    infoUnitId?: number;
    refObjectId?: number;
    date?: string;
  }>(),
);

export const JournalEntriesLoadPaginatedFail = createAction(
  '[Journal Entries API] Load JournalEntries Paginated Fail',
  props<{ error: HttpErrorResponse }>(),
);
export const JournalEntriesLoad = createAction(
  '[Journal Entries API] Load JournalEntries',
  props<{
    infoUnitId?: number;
    refObjectId?: number;
    page?: number;
    size?: number;
    date?: string;
    dateType?: string;
    clearGroup?: boolean;
    statuses?: string[];
    approved?: boolean;
  }>(),
);

export const ClearGroupedJournalEntries = createAction('[Journal Entries API] Clear Grouped Journal Entries');

export const JournalEntriesLoadSuccess = createAction(
  '[Journal Entries API] Load JournalEntries Success',
  props<{
    journalEntries: JournalEntry[];
    pageable?: Paging;
    infoUnitId?: number;
    refObjectId?: number;
    date?: string;
  }>(),
);

export const JournalEntriesLoadFail = createAction(
  '[Journal Entries API] Load JournalEntries Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdateJournalEntry = createAction(
  '[Journal Entries API] Update Journal Entry',
  props<{ journalEntry: Partial<JournalEntry>; resolve?: (arg: boolean) => void }>(),
);

export const UpdateJournalEntrySuccess = createAction(
  '[Journal Entries API] Update Journal Entry Success',
  props<{ journalEntry: JournalEntry }>(),
);

export const UpdateJournalEntryFail = createAction(
  '[Journal Entries API] Update Journal Entry Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const RemoveJournalEntriesByGroupDate = createAction(
  '[Journal Entries API] Update Journal Entries Group Pagination',
  props<{ date: string }>(),
);

export const DeleteJournalEntries = createAction(
  '[Journal Entries API] Delete Journal Entries',
  props<{ entryIds: number[]; notify?: boolean; resolve?: (arg: boolean) => void }>(),
);

export const DeleteJournalEntriesSuccess = createAction(
  '[Journal Entries API] Delete Journal Entries Success',
  props<{ entryIds: number[]; successMessage?: string }>(),
);

export const DeleteJournalEntriesFail = createAction(
  '[Journal Entries API] Delete Journal Entries Fail',
  props<{ error: HttpErrorResponse; errorMessage?: string }>(),
);

export const CreateNewJournalEntries = createAction(
  '[Journal Entries API] Create New Journal Entries',
  props<{
    journalEntries: JournalEntry[];
    infoUnitId?: number;
    refObjectId?: number;
    resolve?: (arg: boolean) => void;
  }>(),
);

export const CreateNewJournalEntriesSuccess = createAction(
  '[Journal Entries API] Create New Journal Entries Success',
  props<{
    journalEntries: JournalEntry[];
    infoUnitId?: number;
    refObjectId?: number;
    successMessage?: string;
  }>(),
);

export const CreateNewJournalEntriesFail = createAction(
  '[Journal Entries API] Create New Journal Entries Fail',
  props<{ error: HttpErrorResponse; infoUnitId?: number; refObjectId?: number; errorMessage?: string }>(),
);

export const LoadExportContainers = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers',
  props<{ refObjectId: number }>(),
);

export const LoadExportContainersSuccess = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers Success',
  props<{ journalEntryContainers: JournalEntryExportContainer[] }>(),
);

export const LoadExportContainersFail = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateNewExportContainer = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container',
  props<{ refObjectId: number; yearMonth: string; includeDocuments: boolean }>(),
);

export const CreateNewExportContainerSuccess = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container Success',
  props<{ journalEntryContainer: JournalEntryExportContainer; includeDocuments: boolean }>(),
);

export const CreateNewExportContainerFail = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const GetExportContainerCsv = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV',
  props<{ refObjectId: number; containerId: number }>(),
);

export const GetExportContainerCsvSuccess = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV Success',
  props<{
    csv: string;
    filename?: string;
    journalEntryContainer: JournalEntryExportContainer;
    blob: Blob;
  }>(),
);

export const GetExportContainerCsvFail = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const SaveExportContainerCsvSuccess = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV Success',
);

export const SaveExportContainerCsv = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV',
  props<{ journalEntryContainer; includeDocuments: boolean }>(),
);

export const SaveExportContainerCsvFail = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdateJournalEntries = createAction(
  '[Journal Entries API] Update Journal Entries',
  props<{ journalEntries: Partial<JournalEntry>[]; dontFetchPaymentInstances?: boolean }>(),
);

export const UpdateJournalEntriesSuccess = createAction(
  '[Journal Entries API] Update Journal Entries Success',
  props<{
    journalEntries: JournalEntry[] | any[];
    successMessage?: string;
    dontFetchPaymentInstances?: boolean;
  }>(),
);

export const UpdateJournalEntriesFail = createAction(
  '[Journal Entries API] Update Journal Entries Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const GetJournalEntryById = createAction(
  '[Journal Entries API] Get JournalEntry By Id',
  props<{ id: number }>(),
);

export const GetJournalEntryByIdSuccess = createAction(
  '[Journal Entries API] Get JournalEntry By Id Success',
  props<{ journalEntry: JournalEntry }>(),
);

export const GetJournalEntryByIdFail = createAction(
  '[Journal Entries API] Get JournalEntry By Id Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const JournalEntriesActions = {
  JournalEntriesLoadPaginated,
  JournalEntriesLoadPaginatedSuccess,
  JournalEntriesLoadPaginatedFail,
  JournalEntriesLoad,
  JournalEntriesLoadSuccess,
  JournalEntriesLoadFail,
  UpdateJournalEntry,
  UpdateJournalEntrySuccess,
  UpdateJournalEntryFail,
  RemoveJournalEntriesByGroupDate,
  ClearGroupedJournalEntries,
  DeleteJournalEntries,
  DeleteJournalEntriesSuccess,
  DeleteJournalEntriesFail,
  CreateNewJournalEntries,
  CreateNewJournalEntriesSuccess,
  CreateNewJournalEntriesFail,
  UpdateJournalEntries,
  UpdateJournalEntriesSuccess,
  UpdateJournalEntriesFail,
  LoadExportContainers,
  LoadExportContainersSuccess,
  LoadExportContainersFail,
  CreateNewExportContainer,
  CreateNewExportContainerSuccess,
  CreateNewExportContainerFail,
  GetExportContainerCsvSuccess,
  GetExportContainerCsvFail,
  SaveExportContainerCsvSuccess,
  SaveExportContainerCsvFail,
  SaveExportContainerCsv,
  GetJournalEntryById,
  GetJournalEntryByIdSuccess,
  GetJournalEntryByIdFail,
};
