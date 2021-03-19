import { createAction, props } from '@ngrx/store';

export const uploadFilesSuccess = createAction(
  '[file-upload] Upload Files success',
  props<{ successMessage: string }>(),
);

export const uploadFilesFail = createAction(
  '[file-upload] Upload Files fail',
  props<{ error: any }>(),
);
