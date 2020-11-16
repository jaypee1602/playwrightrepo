import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {getCreditorsTotalAmount, getDebtorsTotalAmount} from '../dashboard.selectors';
import {AccountTotalsDescriptor, PartnerType} from '@app/core/models';

@Component({
  selector: 'do-partners-widget',
  templateUrl: './partners-widget.component.html',
  styleUrls: ['./partners-widget.component.scss']
})
export class PartnersWidgetComponent implements OnInit, OnDestroy {

  totalAmountAccounts: {refObjectId: number, amountCalculations: AccountTotalsDescriptor[]}[] = [];
  title: string;

  private subscription: Subscription = new Subscription();

  @Input() set partnerType(type: PartnerType) {
    if (type === PartnerType.creditor) {
      const creditorsSubscription = this.store.select(getCreditorsTotalAmount).subscribe(creditorAccounts => {
        this.totalAmountAccounts = creditorAccounts;
      });
      this.subscription.add(creditorsSubscription);
    } else {
      const debtorsSubscription = this.store.select(getDebtorsTotalAmount).subscribe(debtorAccounts => {
        this.totalAmountAccounts = debtorAccounts;
      });
      this.subscription.add(debtorsSubscription);
    }
    this.title = type === PartnerType.creditor ? 'Kreditoren' : 'Debitoren';
  }

  constructor(
    private store: Store<State>
  ) {
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
