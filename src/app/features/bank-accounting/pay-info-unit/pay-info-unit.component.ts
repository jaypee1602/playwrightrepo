import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '../bank-accounting.actions';
import {InformationUnit, PaymentAccount, RefObject, StatusToRights} from '@app/core/models';
import {getIsLoadingInfoUnit} from '../bank-accounting.selectors';
import {getInfoUnitsByStatusRange, getPaymentsAll, getRefObjectsAll} from '@app/core/entities';
import {PaymentsActions} from '@app/core/entities/payments';
import {InfoUnitService} from '@app/core/services';

@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html'
})
export class PayInfoUnitComponent implements OnInit, OnDestroy {

  infoUnit: InformationUnit;
  refObjects$: Observable<RefObject[]>;
  isLoading$: Observable<boolean>;
  informationUnits$: Observable<InformationUnit[]>;
  payments: PaymentAccount[] = [];
  payment: PaymentAccount;
  infoUnitIds: number[] = [];
  filterInfoUnits: {value: number[], name: string};
  loadingSum = false;
  infoUnitsCreditSum = null;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private infoUnitService: InfoUnitService
  ) {
    this.informationUnits$ = this.store.select(getInfoUnitsByStatusRange, {
      min: StatusToRights.INFO_UNIT_APPROVE_PAYMENT,
      max: StatusToRights.INFO_UNIT_PAY
    });
    this.refObjects$ = this.store.select(getRefObjectsAll);
    this.isLoading$ = store.select(getIsLoadingInfoUnit);
  }

  ngOnInit() {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.store.dispatch(actions.loadInformationUnits());
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => {
      // TODO: remove map when payments API will work correct
      this.payments = payments.map(item => {
        item.balance = 100;
        return item;
      });
      })
    );
    this.subscription.add(paymentsSubscription);
  }

  onSelectInfoUnits(infoUnitIds) {
    if (infoUnitIds && infoUnitIds.length) {
      this.loadingSum = true;
      this.infoUnitIds = infoUnitIds;
      const journalEntriesSubscription = this.infoUnitService.getJournalEntries(this.infoUnitIds).subscribe(entries => {
          this.loadingSum = false;
          this.infoUnitsCreditSum = entries.reduce((acc, item) =>
            acc + item.reduce((initAmount, el) => initAmount + el.creditPositions[0].amount, 0), 0);
        },
        () => this.loadingSum = false
      );
      this.subscription.add(journalEntriesSubscription);
    } else {
      this.infoUnitsCreditSum = null;
      this.infoUnitIds = null;
    }
  }

  onSelectPayment(payment) {
    this.payment = payment[0];
  }

  match() {

  }

  onFilterRefObject(refObject) {
    if (refObject) {
      this.filterInfoUnits = {value: [refObject], name: 'refObjectId'};
    } else {
      this.filterInfoUnits = null;
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
