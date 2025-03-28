import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InfoUnitStatusString, PaymentInstance, PaymentInstanceResponse } from '@app/shared/models';
import { PaymentInstanceApiService } from '@app/shared/services/api';
import { InfoUnitFacadeService } from '@app/shared/services/facade';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade/payment-instance-facade.service';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { RefObjectService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { InfoUnitsActions } from '@app/store/entities/infoUnits';
import { JournalEntriesActions } from '@app/store/entities/journalEntries';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TranslateService } from '@ngx-translate/core';
import { EMPTY, forkJoin, of } from 'rxjs';
import { catchError, concatMap, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import * as paymentInstanceAction from './paymentInstance.actions';
import { PartnersActions } from "@app/store/entities/partners";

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
    private infoUnitFacadeService: InfoUnitFacadeService,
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
      switchMap(({ paymentInstanceId, journalEntries, isbookingsReview, dontFetchPaymentInstances }) =>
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
                  dontFetchPaymentInstances,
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
      map(({ paymentInstance, dontFetchPaymentInstances }) =>
        JournalEntriesActions.UpdateJournalEntriesSuccess({
          journalEntries: paymentInstance.journalEntries,
          successMessage: null,
          dontFetchPaymentInstances,
        }),
      ),
    ),
  );

  updateScheduledPaymentInstance = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.UpdateScheduledPaymentInstance),
      switchMap(({ journalEntries, journalEntriesToDelete, journalEntriesToCreate }) => {
        const observable = this.paymentInstanceService.updatePaymentInstance(
          journalEntries[0]?.paymentInstanceId,
          {
            journalEntriesToCreate: [...journalEntriesToCreate],
            journalEntriesToUpdate: [...journalEntries],
            journalEntriesToDelete: [...journalEntriesToDelete],
          },
        );

        return observable.pipe(
          map((paymentInstances: PaymentInstance) =>
            paymentInstanceAction.UpdateScheduledPaymentInstanceSuccess({
              paymentInstances: [paymentInstances],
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
      switchMap(({ infoUnitId }) =>
        of(
        InfoUnitsActions.loadInfoUnitById({ infoUnitId }),
        PartnersActions.PartnersLoad())),
    ),
  );

  CreateScheduledPaymentInstanceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.CreateScheduledPaymentInstanceSuccess),
      switchMap(({ infoUnitId }) =>
        of(
          InfoUnitsActions.loadInfoUnitById({ infoUnitId }),
          PartnersActions.PartnersLoad())),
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
      switchMap(({ paymentInstanceId, isLastInfoUnit }) =>
        this.paymentInstanceService.approvePaymentInstance(paymentInstanceId).pipe(
          map((paymentInstances: PaymentInstance[]) =>
            paymentInstanceAction.ApprovePaymentInstanceSuccess({
              successMessage: this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
              paymentInstances,
              isLastInfoUnit,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.ApprovePaymentInstanceFail({ error }))),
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

  loadInfoUnitsAfterApprovePaymentInstanceSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(paymentInstanceAction.ApprovePaymentInstanceSuccess),
        tap(({ isLastInfoUnit }) => {
          this.infoUnitFacadeService.deleteInfoUnit();
          const currentParams = { ...this.route.snapshot.queryParams };
          if (isLastInfoUnit && parseInt(currentParams?.page, 10) > 0) {
            currentParams.page = +currentParams.page - 1;
          }
          delete currentParams.infoUnitId;
          delete currentParams.step;
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: currentParams,
          });
        }),
      ),
    { dispatch: false },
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
}
