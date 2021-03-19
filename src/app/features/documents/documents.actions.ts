import { createAction, props } from '@ngrx/store';

export const getJournalEntriesByInfoUnitId = createAction(
  '[Documents Page] Fetch Journal Entries By InfoUnit',
  props<{ infoUnitId: number }>(),
);

export const getJournalEntriesByInfoUnitIdSuccess = createAction(
  '[Documents Page] Fetch Journal Entries By InfoUnit Success',
  props<{ journalEntries: any[] }>(),
);

export const getJournalEntriesByInfoUnitIdFail = createAction(
  '[Documents Page] Fetch Journal Entries By InfoUnit Fail',
  props<{ error: any }>(),
);
