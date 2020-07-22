import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType, ROOT_EFFECTS_INIT} from '@ngrx/effects';
import {map, filter, tap, concatMapTo, concatMap, withLatestFrom} from 'rxjs/operators';
import * as WorkspaceActions from '../workspace/workspace.actions';
import * as UserActions from '../user/user.actions';
import {EntityActions, getRefObjectsAll} from '@app/core/entities/';
import * as AuthActions from '../auth/auth.actions';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as InfoUnitCommentActions from '@app/components/infoUnit/info-unit-comment/info-unit-comment.actions';
import * as BankAccountingActions from '@app/features/bank-accounting/bank-accounting.actions';
import * as ManualBookingActions from '@app/features/accounting/manualBooking/manualBooking.actions';
import {NotificationService, StoreService} from '@app/core/services';
import {RefObjActions} from '@app/core/entities/refObjects';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';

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
    concatMapTo([
      WorkspaceActions.loadWorkspace(),
      UserActions.MyUserLoad(),
      EntityActions.CategoriesActions.CategoriesLoad()
    ])
  ));

  appLoadUserRights$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.MyUserLoadSuccess),
    map(({user}) => UserActions.UserRightsLoad({user}))));

  appLoadRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.MyUserLoadSuccess),
    map(() => EntityActions.RefObjActions.RefObjLoad())));

  appLoadCommonBookingAccounts$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.RefObjLoadSuccess),
    map(() => EntityActions.RefObjActions.initLoadCommonAccounts())
  ));

  appLoadBookingAccounts$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.initLoadCommonAccountsSuccess),
    withLatestFrom(this.store.select(getRefObjectsAll)),
    map(([accounts, refObjects]) => EntityActions.RefObjActions.batchBookingAccountsLoad({refObjects}))
  ));

  appLoadSpecificBookingAccounts$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.batchBookingAccountsLoad),
    concatMap(({refObjects}) => refObjects.map(
      refObject => EntityActions.RefObjActions.loadBookingAccounts({refObjectId: refObject.id}))
    )
  ));

  appSuccessNotifications$ = createEffect(() => this.actions$.pipe(
    ofType(
      FileUploadActions.uploadFilesSuccess, EntityActions.PartnersActions.DeletePartnerSuccess,
      EntityActions.RefObjActions.DeleteRefObjectSuccess, EntityActions.UsersActions.DeleteUserSuccess,
      ManualBookingActions.addManualBookingSuccess, ManualBookingActions.updateManualBookingSuccess
    ),
    map(({successMessage}: any) => successMessage),
    tap(successMessage => this.notificationService.open(successMessage))
  ), {dispatch: false});

  appFailNotifications$ = createEffect(() => this.actions$.pipe(
    ofType(
      FileUploadActions.uploadFilesFail,
      EntityActions.PartnersActions.UpsertPartnerFail,
      EntityActions.PartnersActions.DeletePartnerFail,
      BankAccountingActions.createMatchingFail,
      InfoUnitCommentActions.infoUnitCommentAddError,
      EntityActions.RefObjActions.DeleteRefObjectFail,
      EntityActions.CashBooksActions.UpsertCashBookFail,
      EntityActions.UsersActions.UpsertUserFail,
      EntityActions.UsersActions.DeleteUserFail
    ),
    map(({error, errorMessage}: any) => error || errorMessage),
    tap(errorData => this.notificationService.open(
      errorData.error && errorData.error.message || errorData.message || errorData, 'Fail', 'snackbar-fail'))
  ), {dispatch: false});

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private storeService: StoreService,
    private notificationService: NotificationService
  ) {
  }

}
