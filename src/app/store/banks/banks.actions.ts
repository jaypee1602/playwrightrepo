import { createAction, props } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';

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

export const RefreshAllBanksConnections = createAction('[Banks API] Refresh All Banks Connections');

export const RefreshAllBanksConnectionsSuccess = createAction(
  '[Banks API] Refresh All Banks Connections Success',
);

export const RefreshAllBanksConnectionsFail = createAction(
  '[Banks API] Refresh All Banks Connections Fail',
  props<{ error: HttpErrorResponse }>(),
);
