import { Injectable } from '@angular/core';
import { ActionItemsApiService } from '@app/shared/services/api';
import { BankUpdateWizardService, FinApiService } from '@app/shared/services/local';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { ActionItemsActions } from './action-items.actions';

@Injectable()
export class ActionItemsEffects {
  triggerBankLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ActionItemsActions.ActionItemsTriggerBankLogin),
      switchMap(({ actionItemId }) => {
        this.bankWizardService.setBankUpdateWizardProcessingState(true);
        return this.actionItemsApiService.actionItemTriggerBankLogin(actionItemId).pipe(
          map((response: { webFormUri: string }) => {
            if (response?.webFormUri) {
              this.bankWizardService.setBankUpdateWizardProcessingState(false);
            }
            return ActionItemsActions.ActionItemsTriggerBankLoginSuccess(response);
          }),
          catchError((error) => {
            this.bankWizardService.setBankUpdateWizardProcessingState(false);
            return of(ActionItemsActions.ActionItemsTriggerBankLoginFail({ error }));
          }),
        );
      }),
    ),
  );

  triggerBankLoginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ActionItemsActions.ActionItemsTriggerBankLoginSuccess),
        tap(({ webFormUri }) => {
          if (webFormUri) {
            this.finApiService.redirectToWebForm(webFormUri, true);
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

  constructor(
    private actions$: Actions,
    private actionItemsApiService: ActionItemsApiService,
    private bankWizardService: BankUpdateWizardService,
    private finApiService: FinApiService,
  ) {}
}
