import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, tap, concatMap, withLatestFrom, filter } from 'rxjs/operators';
import { NotificationService } from '@app/shared/services/local';
import { getRefObjectsAll, RefObjActions } from '@app/store/entities/refObjects';
import { Store } from '@ngrx/store';
import { State } from '@app/shared/models';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { EntityActions } from '@app/store/entities';
import * as AuthActions from '../auth/auth.actions';
import * as MyUserActions from '../my-user/my-user.actions';

@Injectable()
export class AppEffects {
  appLoadAfterAuthSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.authSuccess),
      concatMap(() => [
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

  appSuccessNotifications$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          InfoUnitsActions.InfoUnitUpdateSuccess,
          EntityActions.UsersActions.DeleteUserSuccess,
          EntityActions.PartnersActions.DeletePartnerSuccess,
          EntityActions.RefObjActions.DeleteRefObjectSuccess,
          EntityActions.CostCentersActions.UpsertCostCenterSuccess,
          EntityActions.JournalEntriesActions.UpdateJournalEntriesSuccess,
          EntityActions.JournalEntriesActions.DeleteJournalEntriesSuccess,
          EntityActions.PaymentInstanceActions.UpdatePaymentInstanceSuccess,
          EntityActions.PaymentInstanceActions.UpdateScheduledPaymentInstanceSuccess,
          EntityActions.PaymentInstanceActions.DeletePaymentInstanceJournalEntrySuccess,
          EntityActions.FinancialAssetsActions.CreateFinancialAssetSuccess,
          EntityActions.FinancialAssetsActions.UpdateFinancialAssetSuccess,
          EntityActions.FinancialAssetsActions.ArchiveFinancialAssetSuccess,
        ),
        map(({ successMessage }) => successMessage),
        filter((message) => !!message),
        tap((successMessage) => this.notificationService.open(successMessage)),
      ),
    { dispatch: false },
  );

  localStorage$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(EntityActions.RefObjActions.DeleteRefObjectSuccess),
        map(({ id }) => id),
        tap((id) => this.formWizardService.removeRefObjectFromLocalStorage(id)),
      ),
    { dispatch: false },
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private notificationService: NotificationService,
    private formWizardService: FormWizardService,
  ) {}
}
