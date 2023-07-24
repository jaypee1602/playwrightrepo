import { Payment, RefObject } from '@app/shared/models';
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/store';
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { getIsLoadingPayments, getPaymentsList } from '@app/store/bank-accounting';
import * as actions from '../../../store/bank-accounting/bank-accounting.actions';

declare interface FilterValues {
  paymentIds?: number[] | null;
}

@Component({
  selector: 'do-bank-account-payments',
  templateUrl: './bank-account-payments.component.html',
  styleUrls: ['./bank-account-payments.component.scss'],
})
export class BankAccountPaymentsComponent implements OnInit {
  paymentsList$: Observable<Payment[]>;

  isPaymentsLoading$: Observable<boolean>;

  formGroup: FormGroup;

  filterPaymentsValues: FilterValues;

  paymentId: number;

  refObject: RefObject;

  constructor(private store: Store<State>, private fb: FormBuilder) {
    this.paymentsList$ = store.select(getPaymentsList);
    this.isPaymentsLoading$ = store.select(getIsLoadingPayments);

    this.formGroup = this.fb.group({
      refObjectId: [null],
      paymentAccount: [null],
    });
  }

  ngOnInit(): void {
    this.store.dispatch(actions.getPayments());
  }

  onSelectPaymentAccount(paymentId: number): void {
    if (paymentId) {
      if (this.refObject) {
        this.formGroup.controls.refObjectId.patchValue(null);
      }
      this.filterPaymentsValues = { ...{ paymentIds: [paymentId] } };
    } else {
      this.filterPaymentsValues = { ...{ paymentIds: null } };
    }
    this.paymentId = paymentId;
  }

  onSelectRefObject(refObject: RefObject): void {
    if (refObject) {
      if (this.paymentId) {
        this.formGroup.controls.paymentAccount.patchValue(null);
      }
      this.filterPaymentsValues = { ...{ paymentIds: refObject?.bankAccountIds } };
    } else {
      this.filterPaymentsValues = { ...{ paymentIds: null } };
    }
    this.refObject = refObject;
  }
}
