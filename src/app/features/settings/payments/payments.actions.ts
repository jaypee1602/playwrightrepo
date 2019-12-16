import { createAction, props } from '@ngrx/store';
import { Bank } from '@app/core/models';


export const searchBanks = createAction(
  '[payments] search banks by string',
  props<{ searchText: string }>()
);

export const searchBanksSuccess = createAction(
  '[payments] search banks by string success',
  props<{ banks: Bank[] }>()
);

export const searchBanksError = createAction(
  '[payments] search banks by string error',
  props<{ error: any }>()
);

export const clearSearch = createAction(
  '[payments] clear search'
);
