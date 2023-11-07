import { Injectable } from '@angular/core';
import { ActionItemsApiService } from '@app/shared/services/api';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { ActionItemsActions } from './action-items.actions';

@Injectable()
export class ActionItemsEffects {
  triggerBankLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ActionItemsActions.ActionItemsTriggerBankLogin),
      switchMap(({ actionItemId }) =>
        this.actionItemsApiService.actionItemTriggerBankLogin(actionItemId).pipe(
          map((response: { webFormUri: string }) =>
            ActionItemsActions.ActionItemsTriggerBankLoginSuccess(response),
          ),
          catchError((error) => of(ActionItemsActions.ActionItemsTriggerBankLoginFail({ error }))),
        ),
      ),
    ),
  );

  triggerBankLoginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ActionItemsActions.ActionItemsTriggerBankLoginSuccess),
        tap(({ webFormUri }) => {
          if (webFormUri) {
            window.location.href = webFormUri;
          }
        }),
      ),
    { dispatch: false },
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
