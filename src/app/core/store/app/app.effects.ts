import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, tap, concatMapTo, concatMap, withLatestFrom, mergeMap, distinctUntilChanged} from 'rxjs/operators';
import * as UserActions from '../user/user.actions';
import {EntityActions, getRefObjectsAll, getPaymentsAll} from '@app/core/entities/';
import * as AuthActions from '../auth/auth.actions';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as BankAccountingActions from '@app/features/bank-accounting/bank-accounting.actions';
import * as AccountingActions from '@app/features/accounting/accounting.actions';
import {NotificationService, TasksNotificationsService} from '@app/core/services';
import {RefObjActions} from '@app/core/entities/refObjects';
import {Store, select} from '@ngrx/store';
import {State} from '@app/core/store';


@Injectable()
export class AppEffects {

  appLoadAfterAuthSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    concatMapTo([
      UserActions.MyUserLoad(),
      EntityActions.CategoriesActions.CategoriesLoad(),
      EntityActions.PaymentsActions.PaymentsLoad()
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
    ofType(RefObjActions.initLoadCommonAccountsSuccess, RefObjActions.getAllSpecificAccounts),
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

  callCheckRefObjectAssigning$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.PaymentsActions.UpdatePaymentSuccess, EntityActions.PaymentsActions.PaymentsLoadSuccess),
    mergeMap(() =>
      this.store.pipe(
        select(getPaymentsAll),
        distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
        map(payments => EntityActions.PaymentsActions.CheckRefObjectAssigning({payments}))
      )),
  ));

  checkRefObjectAssigning$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.PaymentsActions.CheckRefObjectAssigning),
    tap(({payments}) => this.tasksNotificationsService.checkRefObjectAssigning(payments)),
  ), {dispatch: false});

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
    private notificationService: NotificationService,
    private tasksNotificationsService: TasksNotificationsService
  ) {
  }

}
