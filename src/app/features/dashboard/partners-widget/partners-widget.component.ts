import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {distinctUntilChanged} from 'rxjs/operators';
import {getCreditorsTotalAmount, getDebtorsTotalAmount} from '../dashboard.selectors';
import {getRefObjectsAll} from '@app/core/entities';
import {UtilsService} from '@app/core/services';
import {AccountTotalsDescriptor, PartnerType, RefObject} from '@app/core/models';

@Component({
  selector: 'do-partners-widget',
  templateUrl: './partners-widget.component.html',
  styleUrls: ['./partners-widget.component.scss']
})
export class PartnersWidgetComponent implements OnInit, OnDestroy {

  refObjects: RefObject[];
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

  @Output() onRemoveWidget = new EventEmitter();

  constructor(
    private store: Store<State>,
    private utilsService: UtilsService
  ) {
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  ngOnInit() {
    // compare with distinctUntilChanged to avoid double calls
    const refObjectsSubscription = this.store.select(getRefObjectsAll)
      .pipe(distinctUntilChanged((prev, curr) => prev.length === curr.length))
      .subscribe(refObjects => this.refObjects = refObjects);
    this.subscription.add(refObjectsSubscription);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
