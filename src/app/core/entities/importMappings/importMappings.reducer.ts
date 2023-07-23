import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { ImportMapping } from '@app/shared/models';
import { ImportMappingsActions } from './importMappings.actions';

export interface ImportMappingsState extends EntityState<ImportMapping> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<ImportMapping> = createEntityAdapter<ImportMapping>({});
export const initialState: ImportMappingsState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(ImportMappingsActions.ImportMappingsLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(ImportMappingsActions.ImportMappingsLoadSuccess, (state, { importMappings }) =>
    adapter.upsertMany(importMappings, { ...state, isLoading: false }),
  ),
  on(ImportMappingsActions.ImportMappingsLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(ImportMappingsActions.CreateImportMappingSuccess, (state, { importMapping }) =>
    adapter.upsertOne(importMapping, { ...state }),
  ),
  on(ImportMappingsActions.DeleteImportMappingSuccess, (state, { id }) =>
    adapter.removeOne(id, { ...state }),
  ),
);

export function ImportMappingsReducer(state: ImportMappingsState, action: Action): ImportMappingsState {
  return reducer(state, action);
}

export const ImportMappingsSelectors = adapter.getSelectors();
