import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap, mergeMap, distinctUntilChanged } from 'rxjs/operators';
import { TasksNotificationsService } from '@app/shared/services/local';
import { Store, select } from '@ngrx/store';
import { EntityActions } from '@app/store/entities';
import { getPaymentsAll } from '@app/store/entities/payments';
import { getRefObjectsAll } from '@app/store/entities/refObjects';
import { State } from '@app/shared/models';

@Injectable()
export class TasksNotificationsEffects {
  checkRefObjectAssigning$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          EntityActions.PaymentsActions.UpdatePaymentSuccess,
          EntityActions.PaymentsActions.PaymentsLoadSuccess,
          EntityActions.PaymentsActions.BatchPaymentsUpdateSuccess,
        ),
        mergeMap(() =>
          this.store.pipe(
            select(getPaymentsAll),
            distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
            tap((payments) => this.tasksNotificationsService.checkRefObjectsAssigning(payments)),
          ),
        ),
      ),
    { dispatch: false },
  );

  checkRefObjectFields$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(EntityActions.RefObjActions.RefObjLoadSuccess),
        mergeMap(() =>
          this.store.pipe(
            select(getRefObjectsAll),
            distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
            tap((refObjects) => this.tasksNotificationsService.checkRefObjectsFields(refObjects)),
          ),
        ),
      ),
    { dispatch: false },
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private tasksNotificationsService: TasksNotificationsService,
  ) {}
}
