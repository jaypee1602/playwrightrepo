import { createAction, props } from '@ngrx/store';
import { Matching } from '@app/core/models';
import { HttpErrorResponse } from '@angular/common/http';

export const CreateMatching = createAction(
  '[Matching API] Create Matching',
  props<{ informationUnitIds: number[]; transactionIds: number[]; differenceAction?: string }>(),
);

export const CreateMatchingSuccess = createAction(
  '[Matching API] Create Matching Success',
  props<{ matching: Matching }>(),
);

export const CreateMatchingFail = createAction(
  '[Matching API] Create Matching Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const LoadMatchings = createAction('[Matching API] Load Matchings');

export const LoadMatchingsSuccess = createAction(
  '[Matching API] Load Matchings Success',
  props<{ matchings: Matching[] }>(),
);

export const LoadMatchingsFail = createAction(
  '[Matching API] Load Matchings Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteMatching = createAction('[Matching API] Delete Matching', props<{ id: number }>());

export const DeleteMatchingSuccess = createAction(
  '[Matching API] Delete Matching Success',
  props<{ id: number }>(),
);

export const DeleteMatchingFail = createAction(
  '[Matching API] Delete Matching Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const MatchingsActions = {
  LoadMatchings,
  LoadMatchingsSuccess,
  LoadMatchingsFail,
  CreateMatching,
  CreateMatchingSuccess,
  CreateMatchingFail,
  DeleteMatching,
  DeleteMatchingSuccess,
  DeleteMatchingFail,
};
