import {createAction, props} from '@ngrx/store';

export const DeletePartner = createAction(
  '[Partners] delete partner',
  props<{ partnerId: number }>()
);

