import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType, ROOT_EFFECTS_INIT} from '@ngrx/effects';
import {map, filter, tap, concatMapTo, concatMap, withLatestFrom} from 'rxjs/operators';
import * as UserActions from '../user/user.actions';
import {EntityActions, getRefObjectsAll} from '@app/core/entities/';
import * as AuthActions from '../auth/auth.actions';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as BankAccountingActions from '@app/features/bank-accounting/bank-accounting.actions';
import * as AccountingActions from '@app/features/accounting/accounting.actions';
import {NotificationService, StoreService} from '@app/core/services';
import {RefObjActions} from '@app/core/entities/refObjects';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {AuthService} from '@app/core/services/auth.service';

@Injectable()
export class AppEffects {
  init$ = createEffect(() => this.actions$.pipe(
    ofType(ROOT_EFFECTS_INIT),
    map(() => this.authService.decodedAccessToken || this.storeService.retrieve()),
    filter(token => {
      console.log('token', token);
      return !!token;
    }),
    map(token => AuthActions.authSuccess({token}))
  ));

  appLoadAfterAuthSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    concatMapTo([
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

  appLoadBatchSpecificBookingAccounts$ = createEffect(() => this.actions$.pipe(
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

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(FileUploadActions.uploadFilesSuccess),
    map(() => EntityActions.InfoUnitsActions.loadInfoUnits())
  ));

  appSuccessNotifications$ = createEffect(() => this.actions$.pipe(
    ofType(
      FileUploadActions.uploadFilesSuccess, EntityActions.PartnersActions.DeletePartnerSuccess,
      EntityActions.RefObjActions.DeleteRefObjectSuccess, EntityActions.UsersActions.DeleteUserSuccess,
      AccountingActions.addManualBookingSuccess, AccountingActions.updateManualBookingSuccess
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
      UnifiedProcessViewActions.infoUnitCommentAddError,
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
    private notificationService: NotificationService,
    private authService: AuthService
  ) {
  }

}
