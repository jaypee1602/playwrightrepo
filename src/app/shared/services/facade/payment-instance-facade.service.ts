import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  getPaymentInstanceAll,
  getpaymentInstanceById,
  getPaymentInstancesIsLoading,
  getpaymentInstanceByInfoUnitId,
  getPaymentInstancesSortedByDueDate,
  getRegularJournalEntriesByInfoUnitId,
  getSheduledJournalEntriesByInfoUnitId,
  getPaymentsForApproveAndValidateByInfoUnitId,
  getPaymentInstancePagination,
  getPaymentInstanceGroupPagination,
  getPaymentInstanceGroupDates,
  PaymentInstanceActions,
  getPaymentInstanceWithJournalEntryId,
} from '@app/store/entities/paymentInstance';
import { JournalEntryDTO, PaymentInstance, PaymentsTableFilter, State } from '@app/shared/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceFacadeService {
  constructor(private store: Store<State>) {}

  public isPaymentInstancesLoading(): Observable<boolean> {
    return this.store.select(getPaymentInstancesIsLoading);
  }

  public getPaymentInstancePagination() {
    return this.store.select(getPaymentInstancePagination);
  }

  public getPaymentInstanceGroupPagination(index: number) {
    return this.store.select(getPaymentInstanceGroupPagination(index));
  }

  public getPaymentInstanceGroupDates() {
    return this.store.select(getPaymentInstanceGroupDates);
  }

  public getAllPaymentInstances(): Observable<PaymentInstance[]> {
    return this.store.select(getPaymentInstanceAll);
  }

  public getPaymentInstanceWithJournalEntryId(id: number): Observable<PaymentInstance> {
    return this.store.select(getPaymentInstanceWithJournalEntryId(id));
  }

  public getRegularJournalEntriesByInfoUnitId(informationUnitId: number): Observable<JournalEntryDTO[]> {
    return this.store.select(getRegularJournalEntriesByInfoUnitId(informationUnitId));
  }

  public getScheduledJournalEntriesByInfoUnitId(
    informationUnitId: number,
  ): Observable<
    { journalEntries: JournalEntryDTO[]; executionDateTime: string; paymentInstanceStatus: string }[]
  > {
    return this.store.select(getSheduledJournalEntriesByInfoUnitId(informationUnitId));
  }

  public getPaymentsForApproveAndValidateByInfoUnitId(
    informationUnitId: number,
  ): Observable<PaymentInstance[]> {
    return this.store.select(getPaymentsForApproveAndValidateByInfoUnitId(informationUnitId));
  }

  public getPaymentInstancesSortedByDueDate() {
    return this.store.select(getPaymentInstancesSortedByDueDate());
  }

  public getPaymentInstanceByInfoUnitId(
    informationUnitId: number,
    type?: string,
  ): Observable<PaymentInstance | PaymentInstance[]> {
    return this.store.select(getpaymentInstanceByInfoUnitId(informationUnitId, type));
  }

  public getPaymentInstanceById(paymentInstanceId: number): Observable<PaymentInstance> {
    return this.store.select(getpaymentInstanceById(paymentInstanceId));
  }

  public loadPaymentInstances(): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesLoad());
  }

  public paymentsInstanceClear(): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesClearState());
  }

  public loadPaymentInstancesByInfoUnitId(informationUnitId: number, status?: string[]): void {
    this.store.dispatch(
      PaymentInstanceActions.PaymentInstancesLoadByInfoUnitId({ informationUnitId, status }),
    );
  }

  public loadPaymentInstancesByRefObjectId(refObjectId: number, status?: string | string[]): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesLoadByRefObjectId({ refObjectId, status }));
  }

  public loadPaymentInstancesPaginationByRefObjectId(params: PaymentsTableFilter): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesLoadPagination({ params }));
  }

  public createRegularPaymentInstance(informationUnitId: number, journalEntries): void {
    this.store.dispatch(
      PaymentInstanceActions.CreateRegularPaymentInstance({ informationUnitId, journalEntries }),
    );
  }

  public createScheduledPaymentInstance(informationUnitId, paymentInstance): void {
    this.store.dispatch(
      PaymentInstanceActions.CreateScheduledPaymentInstance({ informationUnitId, paymentInstance }),
    );
  }

  public updatePymentInstance(
    paymentInstanceId: number,
    journalEntries,
    isbookingsReview?: boolean,
    dontFetchPaymentInstances?: boolean,
  ): void {
    this.store.dispatch(
      PaymentInstanceActions.UpdatePaymentInstance({
        paymentInstanceId,
        journalEntries,
        isbookingsReview,
        dontFetchPaymentInstances,
      }),
    );
  }

  public updateScheduledPymentInstance(journalEntries, journalEntriesToDelete): void {
    this.store.dispatch(
      PaymentInstanceActions.UpdateScheduledPaymentInstance({
        journalEntries,
        journalEntriesToDelete,
      }),
    );
  }

  public deletePymentInstanceJournalEntry(
    paymentInstanceId: number,
    JournalEntryId: number,
    infoUnitId: number,
  ): void {
    this.store.dispatch(
      PaymentInstanceActions.DeletePaymentInstanceJournalEntry({
        paymentInstanceId,
        JournalEntryId,
        infoUnitId,
      }),
    );
  }

  public deletePaymentInstanceById(
    paymentInstanceId: number[],
    infoUnitId: number,
    deleteAll: boolean,
  ): void {
    this.store.dispatch(
      PaymentInstanceActions.DeleteScheduledPaymentInstances({ paymentInstanceId, infoUnitId, deleteAll }),
    );
  }

  public removePaymentInstances(paymentInstances: PaymentInstance[]): void {
    this.store.dispatch(PaymentInstanceActions.RemovePaymentInstances({ paymentInstances }));
  }

  public addPaymentInstancesInList(params: PaymentsTableFilter, index: number): void {
    this.store.dispatch(PaymentInstanceActions.AddPaymentInstancesInList({ params, index }));
  }

  public validatePaymentInstance(paymentInstanceId: number[]): void {
    this.store.dispatch(PaymentInstanceActions.ValidatePaymentInstance({ paymentInstanceId }));
  }

  public revokeValidatePaymentInstance(paymentInstanceId: number[]): void {
    this.store.dispatch(PaymentInstanceActions.RevokeValidatePaymentInstance({ paymentInstanceId }));
  }

  public approvePaymentInstance(paymentInstanceId: number[]): void {
    this.store.dispatch(PaymentInstanceActions.ApprovePaymentInstance({ paymentInstanceId }));
  }

  public revokeApprovalPaymentInstance(paymentInstanceId: number[], i: number): void {
    this.store.dispatch(PaymentInstanceActions.RevokeApprovalPaymentInstance({ paymentInstanceId, i }));
  }

  public payPaymentInstance(paymentInstanceId: number, i: number): void {
    this.store.dispatch(PaymentInstanceActions.PayPaymentInstance({ paymentInstanceId, i }));
  }

  public notPayPaymentInstance(paymentInstanceId: number | string): void {
    this.store.dispatch(PaymentInstanceActions.NotPayPaymentInstance({ paymentInstanceId }));
  }

  public clearPaymentInstance(): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesClearState());
  }

  public loadPaymentsGroupDates(refObjectId: number, status?: string | string[]): void {
    this.store.dispatch(PaymentInstanceActions.PaymentInstancesGroupDatesLoad({ refObjectId, status }));
  }
}
