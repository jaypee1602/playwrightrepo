import {createAction, props} from '@ngrx/store';
import {InformationUnitComment} from '@app/core/models';


export const infoUnitCommentDelete = createAction(
  '[InformationUnits Entity] Comment Delete',
  props<{ infoUnitId: number, commentId: number }>()
);

export const infoUnitCommentDeleteSuccess = createAction(
  '[InformationUnits Entity] Comment Delete Success',
  props<{ commentId: number }>()
);

export const infoUnitCommentDeleteError = createAction(
  '[InformationUnits Entity] Comment Delete Error',
  props<{ errorMessage: string }>()
);

export const infoUnitCommentAdd = createAction(
  '[InformationUnits Entity] Comment Add',
  props<{ infoUnitId: number, commentText: string }>()
);

export const infoUnitCommentAddSuccess = createAction(
  '[InformationUnits Entity] Comment Add Success',
  props<{ comment: InformationUnitComment }>()
);

export const infoUnitCommentAddError = createAction(
  '[InformationUnits Entity] Comment Add Error',
  props<{ errorMessage: string }>()
);

export const infoUnitCommentsLoad = createAction(
  '[InformationUnits Entity] Comments Load',
  props<{ infoUnitId: number }>()
);

export const infoUnitCommentsLoadSuccess = createAction(
  '[InformationUnits Entity] Comments Load Success',
  props<{ comments: InformationUnitComment[] }>()
);

export const infoUnitCommentsLoadError = createAction(
  '[InformationUnits Entity] Comments Load Error',
  props<{ errorMessage: string }>()
);

export const infoUnitCoomentActions = {
  infoUnitCommentDelete,
  infoUnitCommentDeleteSuccess,
  infoUnitCommentDeleteError,
  infoUnitCommentAdd,
  infoUnitCommentAddSuccess,
  infoUnitCommentAddError,
  infoUnitCommentsLoad,
  infoUnitCommentsLoadSuccess,
  infoUnitCommentsLoadError,
};
