import {createAction, props} from '@ngrx/store';
import {User} from '@app/core/models';

export const MyUserLoad = createAction(
  '[My User API] Load My User'
);

export const MyUserLoadSuccess = createAction(
  '[My User API] Loaded My User Successfully',
  props<{ user: User }>()
);

export const MyUserLoadFail = createAction(
  '[My User API] Loaded My User Failed',
  props<{ error: any }>()
);




