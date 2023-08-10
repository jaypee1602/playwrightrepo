import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { ImportContainer, ImportData } from '@app/shared/models';
import { ImportContainersActions } from './importContainers.actions';

export interface ImportContainersState extends EntityState<ImportContainer> {
  isLoading: boolean;
  importData: ImportData;
  importDataIsLoading: boolean;
  isCreating: boolean;
}
export const adapter: EntityAdapter<ImportContainer> = createEntityAdapter<ImportContainer>({});
export const initialState: ImportContainersState = adapter.getInitialState({
  isLoading: false,
  importData: null,
  importDataIsLoading: false,
  isCreating: false,
});

const reducer = createReducer(
  initialState,
  on(ImportContainersActions.ImportContainersLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(ImportContainersActions.ImportContainersLoadSuccess, (state, { importContainers }) =>
    adapter.upsertMany(importContainers, {
      ...state,
      isLoading: false,
    }),
  ),
  on(ImportContainersActions.ImportContainersLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(ImportContainersActions.ImportDataLoad, (state) => ({
    ...state,
    importDataIsLoading: true,
  })),
  on(ImportContainersActions.ImportDataLoadSuccess, (state, { importData }) => ({
    ...state,
    importDataIsLoading: false,
    importData,
  })),
  on(ImportContainersActions.ImportDataLoadFail, (state) => ({
    ...state,
    importDataIsLoading: false,
  })),
  on(ImportContainersActions.CreateImportContainer, (state) => ({
    ...state,
    isCreating: true,
  })),
  on(ImportContainersActions.CreateImportContainerSuccess, (state, { importContainer }) =>
    adapter.upsertOne(importContainer, { ...state, isCreating: false }),
  ),
  on(ImportContainersActions.CreateImportContainerFail, (state) => ({
    ...state,
    isCreating: false,
  })),
  on(ImportContainersActions.DeleteImportContainerSuccess, (state, { id }) =>
    adapter.removeOne(id, { ...state }),
  ),
);

export function ImportContainersReducer(state: ImportContainersState, action: Action): ImportContainersState {
  return reducer(state, action);
}

export const ImportContainersSelectors = adapter.getSelectors();
