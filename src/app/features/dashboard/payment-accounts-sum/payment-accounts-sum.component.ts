import {Component, EventEmitter, OnDestroy, OnInit, Output} from '@angular/core';
import {Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPaymentsAll, getRefObjectsAll} from '@app/core/entities';
import {PaymentAccount} from '@app/core/models';
import { Router } from '@angular/router';
import {routesList} from '@app/constants';

interface PaymentAccountsSum {
  refObjectName: string;
  paymentAccounts: PaymentAccount[];
}

@Component({
  selector: 'do-payment-accounts-sum',
  templateUrl: './payment-accounts-sum.component.html',
  styleUrls: ['./payment-accounts-sum.component.css']
})
export class PaymentAccountsSumComponent implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();

  public paymentAccountsSumArray: PaymentAccountsSum[];
  public routesList: any;

  @Output() removeWidget = new EventEmitter();

  constructor(private store: Store<State>, private router: Router) {
    this.routesList = routesList;
    this.paymentAccountsSumArray = [];
    const refObjSubscription = this.store.select(getRefObjectsAll).subscribe(refList => {
      refList.forEach((refObject) => {
        const refObjName = refObject.name ? refObject.name : refObject.firstName + ' ' + refObject.lastName;
        const paymentsSubscription = this.store.select(getPaymentsAll).subscribe(data => {
          const accounts = data.filter(
            paymentAccount => paymentAccount.accountType === 'bankAccount' &&
              paymentAccount.refObjectId === refObject.id
          );
          if (accounts) {
            if (!this.paymentAccountsSumArray.find(paymentAccountsSum => paymentAccountsSum.refObjectName === refObjName)) {
              this.paymentAccountsSumArray.push({
                refObjectName: refObjName,
                paymentAccounts: accounts,
              });
            }
          }
        });

        this.subscription.add(paymentsSubscription);
      });
    });

    this.subscription.add(refObjSubscription);
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
