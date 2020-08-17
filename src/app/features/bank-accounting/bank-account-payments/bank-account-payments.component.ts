import { Account, PaymentAccountObj, PaymentAccountType, Payment, RefObject} from '@app/core/models';
import {getRefObjectsAll} from '@app/core/entities';
import { Component, OnInit } from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {getIsLoadingPayments, getPaymentsList} from '../bank-accounting.selectors';
import * as actions from '../bank-accounting.actions';

@Component({
  selector: 'do-bank-account-payments',
  templateUrl: './bank-account-payments.component.html',
  styleUrls: ['./bank-account-payments.component.css']
})
export class BankAccountPaymentsComponent implements OnInit {

  selectedRefObjectId: number = null;
  selectedAccount: PaymentAccountObj = null;

  isLoading$: Observable<boolean>;
  paymentsList$: Observable<Payment[]>;
  refObjects$: Observable<RefObject[]>;

  constructor(
    private store: Store<State>,
  ) { }

  ngOnInit() {
    this.paymentsList$ = this.store.select(getPaymentsList);
    this.isLoading$ = this.store.select(getIsLoadingPayments);
    this.refObjects$ = this.store.select(getRefObjectsAll);
  }

  handleSelectRefObject(refObjectId: number) {
    this.selectedRefObjectId = refObjectId;
    this.selectedAccount = { id: null, type: PaymentAccountType.BANK_ACCOUNT };
  }

  onSelectPaymentAccount(paymentAccount: Account) {
    if (paymentAccount && (!this.selectedAccount || this.selectedAccount.id !== paymentAccount.id)) {
      this.selectedAccount = { id: paymentAccount.id, type: PaymentAccountType.BANK_ACCOUNT };
      this.store.dispatch(actions.getPayments({ finApiBankAccountId: paymentAccount.id }));
    }
  }

}
