import { createAction, props } from '@ngrx/store';
import { Bank, BankConnection } from '@app/core/models';
import { HttpErrorResponse } from '@angular/common/http';

export const SearchBanks = createAction('[Banks API] Search Banks', props<{ searchText: string }>());

export const SearchBanksSuccess = createAction(
  '[Banks API] Search Banks Success',
  props<{ banks: Bank[] }>(),
);

export const SearchBanksFail = createAction(
  '[Banks API] Search Banks Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const ClearSearch = createAction('[Import Banks] Clear Search');

export const ImportBank = createAction(
  '[Banks API] Import Bank',
  props<{ bankId: number; refObjectId?: number }>(),
);

export const ImportBankSuccess = createAction(
  '[Banks API] Import Bank Success',
  props<{ bankConnection: BankConnection; refObjectId?: number }>(),
);

export const ImportBankFail = createAction(
  '[Banks API] Import Bank Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const LoadBankData = createAction('[Banks API] Load Bank Data', props<{ id: number | string }>());

export const LoadBankDataSuccess = createAction('[Banks API] Load Bank Data Success');

export const LoadBankDataFail = createAction(
  '[Banks API] Load Bank Data Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const RefreshBankConnection = createAction(
  '[Banks API] Refresh Bank Connections',
  props<{ id: number }>(),
);

export const RefreshBankConnectionSuccess = createAction('[Banks API] Refresh Bank Connections Success');

export const RefreshBankConnectionFail = createAction(
  '[Banks API] Refresh Bank Connections Fail',
  props<{ error: HttpErrorResponse }>(),
);
