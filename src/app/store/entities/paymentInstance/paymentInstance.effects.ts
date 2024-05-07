import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { InfoUnitStatusString, PaymentInstance, PaymentInstanceResponse } from '@app/shared/models';
import { PaymentInstanceApiService } from '@app/shared/services/api';
import { PaymentInstanceGraphqlService } from '@app/shared/services/api/payment-instance.graphql.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade/payment-instance-facade.service';
import { RefObjectService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TranslateService } from '@ngx-translate/core';
import { EMPTY, forkJoin, of } from 'rxjs';
import { catchError, map, switchMap, mergeMap, tap, withLatestFrom, concatMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { InfoUnitStatusString, PaymentInstance, PaymentInstanceResponse } from '@app/shared/models';
import { EntityActions } from '@app/store/entities';
import { PaymentInstanceApiService } from '@app/shared/services/api';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade/payment-instance-facade.service';
import { HttpErrorResponse } from '@angular/common/http';
import { RefObjectService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';
import { ActivatedRoute, Router } from '@angular/router';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import * as paymentInstanceAction from './paymentInstance.actions';
import { JournalEntriesActions } from '../journalEntries/journalEntries.actions';
import * as paymentInstanceAction from './paymentInstance.actions';

@Injectable()
export class PaymentInstanceEffects {
  constructor(
    private actions$: Actions,
    private refObjectService: RefObjectService,
    private paymentInstanceService: PaymentInstanceApiService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    private route: ActivatedRoute,
    private router: Router,
    private translate: TranslateService,
  ) {}

  loadPaymentInstancesPagination$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesLoadPagination),
      switchMap(({ params }) =>
        this.paymentInstanceService.getPaymentInstancesPagination(params).pipe(
          map((paymentInstancesResponse: PaymentInstanceResponse) =>
            paymentInstanceAction.PaymentInstancesLoadPaginationSuccess({ paymentInstancesResponse }),
          ),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesLoadPaginationFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentInstancesInList$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.AddPaymentInstancesInList),
      switchMap(({ params, index }) =>
        this.paymentInstanceService.getPaymentInstancesPagination(params).pipe(
          map((paymentInstancesResponse: PaymentInstanceResponse) =>
            paymentInstanceAction.AddPaymentInstancesInListSuccess({ paymentInstancesResponse, index }),
          ),
          catchError((error) => of(paymentInstanceAction.AddPaymentInstancesInListFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentInstances$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesLoad),
      switchMap(() =>
        this.paymentInstanceService.getPaymentInstances().pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.PaymentInstancesLoadSuccess({ paymentInstances }),
          ),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesLoadFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentInstancesByInfoUnitId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesLoadByInfoUnitId),
      switchMap(({ informationUnitId, status }) =>
        this.paymentInstanceService.getPaymentInstancesByInformationUnitId(informationUnitId, status).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.PaymentInstancesLoadSuccess({ paymentInstances }),
          ),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesLoadFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentInstancesByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesLoadByRefObjectId),
      switchMap(({ refObjectId, status }) =>
        this.paymentInstanceService.getPaymentInstancesByRefObjectId(refObjectId, status).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.PaymentInstancesLoadSuccess({ paymentInstances }),
          ),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesLoadFail({ error }))),
        ),
      ),
    ),
  );

  createRegularPaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.CreateRegularPaymentInstance),
      switchMap(({ informationUnitId, journalEntries }) =>
        this.paymentInstanceService
          .createRegularPaymentInstance(informationUnitId, journalEntries.journalEntriesToCreate)
          .pipe(
            map((paymentInstance) =>
              paymentInstanceAction.CreateRegularPaymentInstanceSuccess({
                paymentInstance,
                infoUnitId: informationUnitId,
              }),
            ),
            catchError((error) => of(paymentInstanceAction.CreateRegularPaymentInstanceFail({ error }))),
          ),
      ),
    ),
  );

  createSheduledPaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.CreateScheduledPaymentInstance),
      switchMap(({ informationUnitId, paymentInstance }) =>
        this.paymentInstanceService.createScheduledPaymentInstance(paymentInstance).pipe(
          map((paymentInstances: PaymentInstance[]) => {
            return paymentInstanceAction.CreateScheduledPaymentInstanceSuccess({
              paymentInstances,
              infoUnitId: informationUnitId,
            });
          }),
          catchError((error) => of(paymentInstanceAction.CreateScheduledPaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  updatePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.UpdatePaymentInstance),
      switchMap(({ paymentInstanceId, journalEntries, isbookingsReview }) =>
        of({ paymentInstanceId, journalEntries }).pipe(
          withLatestFrom(this.paymentInstanceFacadeService.getPaymentInstanceById(paymentInstanceId)),
          switchMap(([, data]) => {
            if (data?.approvedDate && !isbookingsReview) {
              return of(
                paymentInstanceAction.UpdatePaymentInstanceFail(
                  new HttpErrorResponse({ error: 'payment instance was approved' }),
                ),
              );
            }
            return this.paymentInstanceService.updatePaymentInstance(paymentInstanceId, journalEntries).pipe(
              map((paymentInstance: PaymentInstance) =>
                paymentInstanceAction.UpdatePaymentInstanceSuccess({
                  paymentInstance,
                  successMessage: this.translate.instant('views.notifications.paymentInstances.updated'),
                }),
              ),
              catchError((error) => of(paymentInstanceAction.UpdatePaymentInstanceFail({ error }))),
            );
          }),
        ),
      ),
    ),
  );

  updatePaymentsWithJournalEntry = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.UpdatePaymentInstanceSuccess),
      map(({ paymentInstance }) =>
        JournalEntriesActions.UpdateJournalEntriesSuccess({
          journalEntries: paymentInstance.journalEntries,
        }),
      ),
    ),
  );

  updateScheduledPaymentInstance = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.UpdateScheduledPaymentInstance),
      switchMap(({ journalEntries, journalEntriesToDelete }) => {
        const observables = journalEntries.map((entry) =>
          this.paymentInstanceService.updatePaymentInstance(entry?.paymentInstanceId, {
            journalEntriesToCreate: [],
            journalEntriesToUpdate: [entry],
            journalEntriesToDelete: [...journalEntriesToDelete],
          }),
        );

        return forkJoin(observables).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.UpdateScheduledPaymentInstanceSuccess({
              paymentInstances,
              successMessage: this.translate.instant('views.notifications.paymentInstances.updatedScheduled'),
            }),
          ),
          catchError((error) => of(paymentInstanceAction.UpdatePaymentInstanceFail({ error }))),
        );
      }),
    ),
  );

  deleteScheduledPaymentInstances$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeleteScheduledPaymentInstances),
      concatMap(({ paymentInstanceId, infoUnitId, deleteAll }) =>
        this.paymentInstanceService.deleteScheduledPaymentInstances(paymentInstanceId).pipe(
          map(() =>
            paymentInstanceAction.DeleteScheduledPaymentInstancesSuccess({
              deleteAll,
              infoUnitId,
              paymentInstanceId,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.DeleteScheduledPaymentInstancesFail({ error }))),
        ),
      ),
    ),
  );

  DeleteScheduledPaymentInstanceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeleteScheduledPaymentInstancesSuccess),
      concatMap(({ deleteAll, infoUnitId }) =>
        !deleteAll ? EMPTY : of(InfoUnitsActions.loadInfoUnitById({ infoUnitId })),
      ),
    ),
  );

  deletePaymentInstanceJournalEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstanceJournalEntry),
      concatMap(({ paymentInstanceId, JournalEntryId, infoUnitId }) =>
        this.paymentInstanceService.deletePaymentInstanceJournalEntry(paymentInstanceId, JournalEntryId).pipe(
          map((data: { paymentInstance?: PaymentInstance }) =>
            paymentInstanceAction.DeletePaymentInstanceJournalEntrySuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstance: data?.paymentInstance || null,
              paymentInstanceId,
              infoUnitId,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.DeletePaymentInstanceJournalEntryFail({ error }))),
        ),
      ),
    ),
  );

  deletePaymentInstanceJournalEntrySuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstanceJournalEntrySuccess),
      concatMap(({ paymentInstance, infoUnitId }) =>
        paymentInstance ? EMPTY : of(InfoUnitsActions.loadInfoUnitById({ infoUnitId })),
      ),
    ),
  );

  createRegularPaymentInstanceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.CreateRegularPaymentInstanceSuccess),
      switchMap(({ infoUnitId }) => of(InfoUnitsActions.loadInfoUnitById({ infoUnitId }))),
    ),
  );

  CreateScheduledPaymentInstanceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.CreateScheduledPaymentInstanceSuccess),
      switchMap(({ infoUnitId }) => of(InfoUnitsActions.loadInfoUnitById({ infoUnitId }))),
    ),
  );

  validatePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.ValidatePaymentInstance),
      switchMap(({ paymentInstanceId }) =>
        this.paymentInstanceService.validatePaymentInstance(paymentInstanceId).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.ValidatePaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstances,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.ValidatePaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  revokeValidatePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.RevokeValidatePaymentInstance),
      switchMap(({ paymentInstanceId }) =>
        this.paymentInstanceService.revokePaymentInstanceValidation(paymentInstanceId).pipe(
          map((paymentInstances) =>
            paymentInstanceAction.RevokeValidatePaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstances,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.RevokeValidatePaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  approvePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.ApprovePaymentInstance),
      switchMap(({ paymentInstanceId }) =>
        this.paymentInstanceService.approvePaymentInstance(paymentInstanceId).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.ApprovePaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstances,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.ApprovePaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  revokeApprovalPaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.RevokeApprovalPaymentInstance),
      switchMap(({ paymentInstanceId, i }) =>
        this.paymentInstanceService.revokePaymentInstanceApproval(paymentInstanceId).pipe(
          map((paymentInstances) =>
            paymentInstanceAction.RevokeApprovalPaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstances,
              i,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.RevokeApprovalPaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  deletePaymentInstanceById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstance),
      switchMap(({ paymentInstanceId }) => {
        const deleteObservables = paymentInstanceId.map((id) =>
          this.paymentInstanceService.deletePaymentInstancesById(id),
        );
        return forkJoin(deleteObservables).pipe(
          map(() => paymentInstanceAction.DeletePaymentInstanceSuccess({ paymentInstanceId })),
          catchError((error) => of(paymentInstanceAction.DeletePaymentInstanceFail({ error }))),
        );
      }),
    ),
  );

  payPaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PayPaymentInstance),
      switchMap(({ paymentInstanceId, i }) =>
        this.paymentInstanceService.payPaymentInstance(paymentInstanceId).pipe(
          map((paymentInstance) =>
            paymentInstanceAction.PayPaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstance,
              i,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.PayPaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  notPayPaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.NotPayPaymentInstance),
      switchMap(({ paymentInstanceId }) =>
        this.paymentInstanceService.notPayPaymentInstance(paymentInstanceId).pipe(
          map((paymentInstance) => {
            this.paymentInstanceGraphqlService.refetchPaymentInstancesForNotMatched();
            return paymentInstanceAction.NotPayPaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstance,
            });
          }),
          catchError((error) => of(paymentInstanceAction.NotPayPaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  loadInfoUnitsAfterApprovePaymentInstanceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.ApprovePaymentInstanceSuccess),
      map(() => InfoUnitsActions.InfoUnitUnSelect()),
      tap(() => {
        this.router.navigate([routesList.unifiedProcessView], {
          queryParams: {
            page: this.route.snapshot.queryParams.page,
            size: this.route.snapshot.queryParams.size,
          },
        });
      }),
    ),
  );

  loadInfoPaymentInstanceAfterSuccessMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.CreateMatchingSuccess),
      map(({ refObjectId }) => {
        const lastStoredRefObjectId = this.refObjectService.getLastStoredRefObjectId();
        return paymentInstanceAction.PaymentInstancesLoadByRefObjectId({
          refObjectId: refObjectId || lastStoredRefObjectId,
          status: [InfoUnitStatusString.PAID, InfoUnitStatusString.PARTIALLY_MATCHED],
        });
      }),
    ),
  );

  loadInfoPaymentInstanceAfterDeleteMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.DeleteMatchingSuccess),
      map(({ refObjectId }) => {
        const lastStoredRefObjectId = this.refObjectService.getLastStoredRefObjectId();
        return paymentInstanceAction.PaymentInstancesLoadByRefObjectId({
          refObjectId: refObjectId || lastStoredRefObjectId,
          status: [InfoUnitStatusString.MATCHED, InfoUnitStatusString.PARTIALLY_MATCHED],
        });
      }),
    ),
  );

  loadPaymentsInstanceGroupDates$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesGroupDatesLoad),
      switchMap(({ refObjectId, status }) =>
        this.paymentInstanceService.getPaymentsInstanceGroupDates(refObjectId, status).pipe(
          map((dates) =>
            paymentInstanceAction.PaymentInstancesGroupDatesSuccess({
              dates,
              refObjectId,
              status,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesGroupDatesFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentsInstanceGroupDatesSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesGroupDatesSuccess),
      switchMap(({ dates, refObjectId, status }) =>
        forkJoin([
          ...dates.map((dueDateMonth) =>
            this.paymentInstanceService.getPaymentInstancesPagination({
              refObjectId,
              status,
              dueDateMonth,
            }),
          ),
        ]).pipe(
          mergeMap((paymentInstances: PaymentInstanceResponse[]) => {
            const array = paymentInstances.map((paymentInstancesResponse) => {
              return paymentInstanceAction.PaymentInstancesAddNewDataSuccess({ paymentInstancesResponse });
            });
            return array;
          }),
          catchError((error) => of(paymentInstanceAction.PaymentInstancesLoadFail({ error }))),
        ),
      ),
    ),
  );
}
