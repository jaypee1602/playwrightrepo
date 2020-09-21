import {Payment, RefObject} from '@app/core/models';
import {getRefObjectsAll} from '@app/core/entities';
import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {getIsLoadingPayments, getPaymentsList} from '../bank-accounting.selectors';
import * as actions from '../bank-accounting.actions';

declare interface FilterValues {
  paymentId?: number;
  refObjectId?: number;
}

@Component({
  selector: 'do-bank-account-payments',
  templateUrl: './bank-account-payments.component.html',
  styleUrls: ['./bank-account-payments.component.scss']
})
export class BankAccountPaymentsComponent implements OnInit {

  isPaymentsLoading$: Observable<boolean>;
  paymentsList$: Observable<Payment[]>;
  refObjects$: Observable<RefObject[]>;

  filterPaymentsValues: FilterValues;
  paymentId: number;
  refObjectId: number;
  selectedPayment = null;
  selectedRefObjectId = null;

  constructor(
    private store: Store<State>,
  ) {
    this.paymentsList$ = store.select(getPaymentsList);
    this.isPaymentsLoading$ = store.select(getIsLoadingPayments);
    this.refObjects$ = store.select(getRefObjectsAll);
  }

  ngOnInit() {
    this.store.dispatch(actions.getPayments());
  }

  onSelectPaymentAccount(paymentId) {
    if (paymentId) {
      this.paymentId = paymentId;
      this.filterPaymentsValues = {...{paymentId, refObjectId: null}};
      if (this.refObjectId) {
        this.selectedRefObjectId = this.selectedRefObjectId === null ? '' : null;
      }
    } else {
      const refObjectId = this.filterPaymentsValues && this.filterPaymentsValues.refObjectId || null;
      this.filterPaymentsValues = {...{paymentId: null, refObjectId}};
    }
  }

  onSelectRefObject(refObjectId) {
    if (refObjectId) {
      this.refObjectId = refObjectId;
      this.filterPaymentsValues = {...{refObjectId, paymentId: null}};
      if (this.paymentId) {
        this.selectedPayment = this.selectedPayment === null ? '' : null;
      }
    } else {
      const paymentId = this.filterPaymentsValues && this.filterPaymentsValues.paymentId || null;
      this.filterPaymentsValues = {...{refObjectId: null, paymentId}};
    }
  }
}
