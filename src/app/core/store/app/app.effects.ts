import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType, ROOT_EFFECTS_INIT} from '@ngrx/effects';
import * as WorkspaceActions from '../workspace/workspace.actions';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as InfoUnitsActions from '@app/core/entities/infoUnits/infoUnits.actions';
import {EntityActions} from '@app/core/entities/';
import * as AuthActions from '../auth/auth.actions';
import {NotificationService, StoreService} from '@app/core/services';
import {map, filter, tap} from 'rxjs/operators';


@Injectable()
export class AppEffects {
  init$ = createEffect(() => this.actions$.pipe(
    ofType(ROOT_EFFECTS_INIT),
    map(() => this.storeService.retrieve()),
    filter(token => !!token),
    map(token => AuthActions.authSuccess({token}))
  ));

  appLoadWorkspace$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    map(() => WorkspaceActions.loadWorkspace()),
  ));

  appLoadRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(WorkspaceActions.loadWorkspaceSuccess),
    map(({workspace}) => workspace.refRootId),
    map(refRootId => EntityActions.RefObjActions.RefObjLoad({refRootId})),
  ));

  appLoadCategories$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    map(() => EntityActions.CategoriesActions.CategoriesLoad()),
  ));

  appSuccessNotifications$ = createEffect(() => this.actions$.pipe(
    ofType(UnifiedProcessViewActions.uploadFileSuccess, InfoUnitsActions.InfoUnitsDeleteSuccess, InfoUnitsActions.InfoUnitsUpdateSuccess),
    map( ({ successMessage }) => successMessage),
    tap( successMessage => this.notificationService.open(successMessage))
  ), {dispatch: false});

  appFailNotifications$ = createEffect(() => this.actions$.pipe(
    ofType(UnifiedProcessViewActions.uploadFileFail, InfoUnitsActions.InfoUnitsDeleteFail, InfoUnitsActions.InfoUnitsUpdateFail),
    map( ({ error }) => error),
    tap( error => this.notificationService.open(error, 'Fail', 'snackbar-fail'))
  ), {dispatch: false});

  constructor(
    private actions$: Actions,
    private storeService: StoreService,
    private notificationService: NotificationService
  ) {
  }

}
