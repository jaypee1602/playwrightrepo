import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, tap, concatMapTo, concatMap, withLatestFrom, filter } from 'rxjs/operators';
import { EntityActions, getRefObjectsAll } from '@app/core/entities/';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as UnifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as BankAccountingActions from '@app/features/bank-accounting/bank-accounting.actions';
import { NotificationService } from '@app/core/services';
import { RefObjActions } from '@app/core/entities/refObjects';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { InfoUnitsActions } from '@app/core/entities/infoUnits';
import * as AuthActions from '../auth/auth.actions';
import * as MyUserActions from '../my-user/my-user.actions';

@Injectable()
export class AppEffects {
  appLoadAfterAuthSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.authSuccess),
      concatMapTo([
        MyUserActions.MyUserLoad(),
        EntityActions.CategoriesActions.CategoriesLoad(),
        EntityActions.PaymentsActions.PaymentsLoad(),
      ]),
    ),
  );

  appLoadUserRights$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserLoadSuccess),
      map(({ user }) => MyUserActions.MyUserRightsLoad({ user })),
    ),
  );

  appLoadRefObject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MyUserActions.MyUserLoadSuccess),
      map(() => EntityActions.RefObjActions.RefObjLoad()),
    ),
  );

  appLoadCommonBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.RefObjLoadSuccess),
      map(() => EntityActions.RefObjActions.initLoadCommonAccounts()),
    ),
  );

  appLoadBatchSpecificBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.initLoadCommonAccountsSuccess, RefObjActions.getAllSpecificAccounts),
      withLatestFrom(this.store.select(getRefObjectsAll)),
      map(([, refObjects]) => EntityActions.RefObjActions.batchBookingAccountsLoad({ refObjects })),
    ),
  );

  appLoadSpecificBookingAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RefObjActions.batchBookingAccountsLoad),
      concatMap(({ refObjects }) =>
        refObjects.map((refObject) =>
          EntityActions.RefObjActions.loadBookingAccounts({
            refObjectId: refObject.id,
          }),
        ),
      ),
    ),
  );

  uploadFileSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FileUploadActions.uploadFilesSuccess),
      map(() => EntityActions.InfoUnitsActions.loadInfoUnits()),
    ),
  );

  appSuccessNotifications$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          FileUploadActions.uploadFilesSuccess,
          EntityActions.PartnersActions.DeletePartnerSuccess,
          EntityActions.RefObjActions.DeleteRefObjectSuccess,
          EntityActions.UsersActions.DeleteUserSuccess,
          EntityActions.JournalEntriesActions.DeleteJournalEntriesSuccess,
          InfoUnitsActions.InfoUnitUpdateSuccess,
        ),
        map(({ successMessage }: any) => successMessage),
        filter((message) => !!message),
        tap((successMessage) => this.notificationService.open(successMessage)),
      ),
    { dispatch: false },
  );

  appFailNotifications$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          FileUploadActions.uploadFilesFail,
          EntityActions.PartnersActions.UpsertPartnerFail,
          EntityActions.PartnersActions.DeletePartnerFail,
          BankAccountingActions.createMatchingFail,
          UnifiedProcessViewActions.infoUnitCommentAddError,
          EntityActions.RefObjActions.DeleteRefObjectFail,
          EntityActions.CashBooksActions.UpsertCashBookFail,
          EntityActions.UsersActions.UpsertUserFail,
          EntityActions.UsersActions.DeleteUserFail,
          EntityActions.JournalEntriesActions.DeleteJournalEntriesFail,
        ),
        map(({ error, errorMessage }: any) => error || errorMessage),
        tap((errorData) =>
          this.notificationService.open(
            (errorData.error && errorData.error.message) || errorData.message || errorData,
            'Fail',
            'snackbar-fail',
          ),
        ),
      ),
    { dispatch: false },
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private notificationService: NotificationService,
  ) {}
}
