import { Injectable } from '@angular/core';
import { ActionItemsApiService } from '@app/core/services/api/action-items.api.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { ActionItemsActions } from './action-items.actions';

@Injectable()
export class ActionItemsEffects {
  triggerBankLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ActionItemsActions.ActionItemsTriggerBankLogin),
      switchMap(({ actionItemId }) =>
        this.actionItemsApiService.actionItemTriggerBankLogin(actionItemId).pipe(
          map((response) => ActionItemsActions.ActionItemsTriggerBankLoginSuccess({ data: response })),
          catchError((error) => of(ActionItemsActions.ActionItemsTriggerBankLoginFail({ error }))),
        ),
      ),
    ),
  );

  actionItemsLoad$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ActionItemsActions.ActionItemsLoad),
      switchMap(() =>
        this.actionItemsApiService.getActionItems().pipe(
          map((response) => ActionItemsActions.ActionItemsLoadSuccess({ actionItems: response })),
          catchError((error) => of(ActionItemsActions.ActionItemsLoadFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private actionItemsApiService: ActionItemsApiService) {}
}
