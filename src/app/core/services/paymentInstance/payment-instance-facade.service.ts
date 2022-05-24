import { Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  getpaymentInstanceById,
  getpaymentInstanceByInfoUnitId,
  getpaymentInstancesSortedByDueDate,
  getRegularJournalEntriesByInfoUnitId,
  getSheduledJournalEntriesByInfoUnitId,
  getPaymentsForApproveAndValidateByInfoUnitId,
} from '@app/core/entities';
import { PaymentInstanceActions } from '@app/core/entities/paymentInstance';
import { PaymentInstance } from '@app/core/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceFacadeService {
  constructor(private store: Store<State>) {}

  public getRegularJournalEntriesByInfoUnitId(informationUnitId: number) {
    return this.store.select(getRegularJournalEntriesByInfoUnitId(informationUnitId));
  }

  public getSheduledJournalEntriesByInfoUnitId(informationUnitId: number) {
    return this.store.select(getSheduledJournalEntriesByInfoUnitId(informationUnitId));
  }

  public getPaymentsForApproveAndValidateByInfoUnitId(informationUnitId: number) {
    return this.store.select(getPaymentsForApproveAndValidateByInfoUnitId(informationUnitId));
  }

  public getpaymentInstancesSortedByDueDate() {
    return this.store.select(getpaymentInstancesSortedByDueDate());
  }

  public getPymentInstanceByInfoUnitId(
    informationUnitId: number,
    type?: string,
  ): Observable<PaymentInstance | PaymentInstance[]> {
    return this.store.select(getpaymentInstanceByInfoUnitId(informationUnitId, type));
  }

  public getPymentInstanceById(paymentInstanceId: number): Observable<PaymentInstance> {
    return this.store.select(getpaymentInstanceById(paymentInstanceId));
  }

  public loadPaymentInstancesByInfoUnitId(informationUnitId: number) {
    return this.store.dispatch(
      PaymentInstanceActions.PaymentInstancesLoadByInfoUnitId({ informationUnitId }),
    );
  }

  public loadPaymentInstancesByRefObjectId(refObjectId: number, status?: string) {
    return this.store.dispatch(
      PaymentInstanceActions.PaymentInstancesLoadByRefObjectId({ refObjectId, status }),
    );
  }

  public createRegularPaymentInstance(informationUnitId: number, journalEntries): void {
    this.store.dispatch(
      PaymentInstanceActions.CreateRegularPaymentInstance({ informationUnitId, journalEntries }),
    );
  }

  public createScheduledPaymentInstance(paymentInstance): void {
    this.store.dispatch(PaymentInstanceActions.CreateScheduledPaymentInstance({ paymentInstance }));
  }

  public updatePymentInstance(paymentInstanceId: number, journalEntries): void {
    this.store.dispatch(PaymentInstanceActions.UpdatePaymentInstance({ paymentInstanceId, journalEntries }));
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

  public deletePaymentInstanceById(paymentInstanceId: number[]): void {
    this.store.dispatch(PaymentInstanceActions.DeletePaymentInstance({ paymentInstanceId }));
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
}
