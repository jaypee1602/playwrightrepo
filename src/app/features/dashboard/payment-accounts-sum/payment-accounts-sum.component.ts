import {Component, OnDestroy, OnInit} from '@angular/core';
import {combineLatest, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPaymentsAll, getRefObjectsAll} from '@app/core/entities';
import {NodeTypeIds, PaymentAccount} from '@app/core/models';
import {routesList} from '@app/constants';

interface PaymentAccountsSum {
  refObjectName: string;
  paymentAccounts: PaymentAccount[];
}

@Component({
  selector: 'do-payment-accounts-sum',
  templateUrl: './payment-accounts-sum.component.html',
  styleUrls: ['./payment-accounts-sum.component.scss']
})
export class PaymentAccountsSumComponent implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();

  public paymentAccountsSumArray: PaymentAccountsSum[];
  public routesList: any;

  constructor(private store: Store<State>) {
    this.routesList = routesList;

    const subscription = combineLatest(this.store.select(getRefObjectsAll), this.store.select(getPaymentsAll))
      .subscribe(([refList, payments]) => {
        this.paymentAccountsSumArray = [];
        refList.forEach(refObject => {
          // filter refObjects with RefEstate type
          if (refObject.nodeType === NodeTypeIds.RefEstate) {
            return;
          }
          const refObjName = refObject.name ?
            refObject.name : `${refObject.firstName}${refObject.lastName ? ' ' + refObject.lastName : ''}`;
          const accounts = payments.filter(paymentAccount => paymentAccount.refObjectId === refObject.id);
          this.paymentAccountsSumArray.push({
            refObjectName: refObjName,
            paymentAccounts: accounts,
          });
        });
      });
    this.subscription.add(subscription);
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
