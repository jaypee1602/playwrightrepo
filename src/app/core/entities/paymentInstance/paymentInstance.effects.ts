import { Injectable } from '@angular/core';
import { EMPTY, forkJoin, Observable, of } from 'rxjs';
import { catchError, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { PaymentInstanceService } from '@app/core/services/paymentInstance/payment-instance.service';
import { PaymentInstanceFacadeService } from '@app/core/services/paymentInstance/payment-instance-facade.service';
import * as paymentInstanceAction from './paymentInstance.actions';
import { InfoUnitsActions } from '../infoUnits/infoUnits.actions';

@Injectable()
export class PaymentInstanceEffects {
  constructor(
    private actions$: Actions,
    private paymentInstanceService: PaymentInstanceService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  loadPaymentInstances$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.PaymentInstancesLoad),
      switchMap(({ informationUnitId }) =>
        this.paymentInstanceService.getPaymentInstancesByInformationUnitId(informationUnitId).pipe(
          map((paymentInstances: any[]) =>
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
            map((data: any) =>
              paymentInstanceAction.CreateRegularPaymentInstanceSuccess({
                paymentInstance: data.paymentInstance,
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
      switchMap(({ paymentInstance }) =>
        this.paymentInstanceService.createScheduledPaymentInstance(paymentInstance).pipe(
          map((paymentInstances) => {
            return paymentInstanceAction.CreateScheduledPaymentInstanceSuccess({ paymentInstances });
          }),
          catchError((error) => of(paymentInstanceAction.CreateScheduledPaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  updatePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.UpdatePaymentInstance),
      switchMap(({ paymentInstanceId, journalEntries }) =>
        of({ paymentInstanceId, journalEntries }).pipe(
          withLatestFrom(this.paymentInstanceFacadeService.getPymentInstanceById(paymentInstanceId)),
          switchMap(([, paymentInstance]: any) => {
            if (paymentInstance?.approvedDate) {
              return EMPTY;
            }
            return this.paymentInstanceService.updatePaymentInstance(paymentInstanceId, journalEntries).pipe(
              map((data: any) =>
                paymentInstanceAction.UpdatePaymentInstanceSuccess({
                  paymentInstance: data?.paymentInstance,
                }),
              ),
              catchError((error) => of(paymentInstanceAction.UpdatePaymentInstanceFail({ error }))),
            );
          }),
        ),
      ),

      // switchMap(
      //   (action) =>
      //     of(action).pipe(
      //       withLatestFrom(this.paymentInstanceFacadeService.getPymentInstanceById(action.paymentInstanceId)),
      //     ),
      //   map((val) => EMPTY),
      //   // map(([action, paymentInstance]: any) => {
      //   //   if (paymentInstance?.approvedDate) {
      //   //     return EMPTY;
      //   //   }
      //   //   return EMPTY;
      //   // }),
      // ),
    ),
  );

  // this.paymentInstanceService
  //           .updatePaymentInstance(action.paymentInstanceId, action.journalEntries)
  //           .pipe(
  //             map((data: any) =>
  //               paymentInstanceAction.UpdatePaymentInstanceSuccess({
  //                 paymentInstance: data?.paymentInstance,
  //               }),
  //             ),
  //             catchError((error) => of(paymentInstanceAction.UpdatePaymentInstanceFail({ error }))),
  //           );

  deletePaymentInstanceJournalEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstanceJournalEntry),
      switchMap(({ paymentInstanceId, JournalEntryId, infoUnitId }) =>
        this.paymentInstanceService.deletePaymentInstanceJournalEntry(paymentInstanceId, JournalEntryId).pipe(
          map((data: any) =>
            paymentInstanceAction.DeletePaymentInstanceJournalEntrySuccess({
              successMessage: 'views.notifications.journalEntryDeleteSuccess',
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

  deletePaymentInstanceById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstance),
      switchMap(({ paymentInstanceId }) => {
        return forkJoin(
          ...paymentInstanceId.map((id) => this.paymentInstanceService.deletePaymentInstancesById(id)),
        ).pipe(
          map(() => paymentInstanceAction.DeletePaymentInstanceSuccess({ paymentInstanceId })),
          catchError((error) => of(paymentInstanceAction.DeletePaymentInstanceFail({ error }))),
        );
      }),
    ),
  );

  deletePaymentInstanceJournalEntrySuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.DeletePaymentInstanceJournalEntrySuccess),
      switchMap(({ paymentInstance, infoUnitId }) =>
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

  validatePaymentInstance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(paymentInstanceAction.ValidatePaymentInstance),
      switchMap(({ paymentInstanceId }) =>
        this.paymentInstanceService.validatePaymentInstance(paymentInstanceId).pipe(
          map((data: any) =>
            paymentInstanceAction.ValidatePaymentInstanceSuccess({
              successMessage: 'views.notifications.journalEntryDeleteSuccess',
              paymentInstances: data?.paymentInstances,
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
          map((data: any) =>
            paymentInstanceAction.RevokeValidatePaymentInstanceSuccess({
              successMessage: 'views.notifications.journalEntryDeleteSuccess',
              paymentInstances: data?.paymentInstances,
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
          map((data: any) =>
            paymentInstanceAction.ApprovePaymentInstanceSuccess({
              successMessage: 'views.notifications.journalEntryDeleteSuccess',
              paymentInstances: data?.paymentInstances,
            }),
          ),
          catchError((error) => of(paymentInstanceAction.ApprovePaymentInstanceFail({ error }))),
        ),
      ),
    ),
  );

  // updateMatching$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(actions.UpdateMatching),
  //     switchMap(({ matchingId, informationUnitIds, transactionIds, differenceAction }) =>
  //       this.apiService
  //         .updateMatching(matchingId, { informationUnitIds, transactionIds, differenceAction })
  //         .pipe(
  //           map((matching) => actions.CreateMatchingSuccess({ matching })),
  //           catchError((error) => of(actions.CreateMatchingFail({ error }))),
  //         ),
  //     ),
  //   ),
  // );

  // deleteMatching$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(actions.DeleteMatching),
  //     mergeMap(({ id }) =>
  //       this.apiService.deleteMatching(id).pipe(
  //         map(() => actions.DeleteMatchingSuccess({ id })),
  //         catchError((error) => of(actions.DeleteMatchingFail({ error }))),
  //       ),
  //     ),
  //   ),
  // );

  // loadMatchingTransactions$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(actions.loadMatchingTransactions),
  //     switchMap(({ transactionIds }) =>
  //       this.apiService.getBatchTransactions(transactionIds).pipe(
  //         map((transactions) => actions.loadMatchingTransactionsSuccess({ transactions })),
  //         catchError((error) => of(actions.loadMatchingTransactionsFail({ error }))),
  //       ),
  //     ),
  //   ),
  // );
}
