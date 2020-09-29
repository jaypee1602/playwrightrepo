import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {PartnerType, RefObject} from '@app/core/models';
import {getCreditorsTotalAmount, getDebtorsTotalAmount} from '../dashboard.selectors';

@Component({
  selector: 'do-partners-widget',
  templateUrl: './partners-widget.component.html',
  styleUrls: ['./partners-widget.component.scss']
})
export class PartnersWidgetComponent implements OnInit, OnDestroy {

  refObjects: RefObject[];
  totalAmountAccounts = [];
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
      this.title = 'Debtors widget';
    }
    this.title = type === PartnerType.creditor ? 'Creditors widget' : 'Debtors widget';
  }

  @Output() onRemoveWidget = new EventEmitter();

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
