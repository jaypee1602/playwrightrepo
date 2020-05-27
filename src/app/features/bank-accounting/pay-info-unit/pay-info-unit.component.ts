import {Component, OnDestroy, OnInit} from '@angular/core';
import {combineLatest, Observable, Subject, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '../bank-accounting.actions';
import {InformationUnit, Partner, PaymentAccount, RefObject, StatusToRights} from '@app/core/models';
import {getInfoUnitsIsLoading} from '../bank-accounting.selectors';
import {
  getCreditorsAll,
  getDebtorsAll,
  getInfoUnitsByStatusRange,
  getPaymentsAll,
  getPaymentsIsLoading
} from '@app/core/entities';
import {PaymentsActions} from '@app/core/entities/payments';
import {CreditorsActions} from '@app/core/entities/creditors';
import {DebtorsActions} from '@app/core/entities/debtors';


@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss']
})
export class PayInfoUnitComponent implements OnInit, OnDestroy {

  informationUnits$: Observable<InformationUnit[]>;
  paymentAccounts: PaymentAccount[] = [];
  selectedPayment: PaymentAccount;
  isLoadingInfoUnits$: Observable<boolean>;
  isLoadingPayments$: Observable<boolean>;
  filterInfoUnitsValue: {value: number[], name: string};
  filterPaymentsValue: {refObjectId: number};
  selectedRefObject: RefObject;
  totalAmount = null;
  clearSelection: Subject<any> = new Subject();
  payments: any[];
  partners: Partner[] = [];

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>
  ) {
    this.informationUnits$ = this.store.select(getInfoUnitsByStatusRange, {
      min: StatusToRights.INFO_UNIT_APPROVE_PAYMENT,
      max: StatusToRights.INFO_UNIT_PAY
    });
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => {
        // TODO: remove map when payments API will work correct
        this.paymentAccounts = payments.map(item => {
          item.balance = 100;
          return item;
        });
      })
    );
    const partnersSubscription  = combineLatest([this.store.select(getCreditorsAll), this.store.select(getDebtorsAll)])
      .subscribe(([creditors, debtors]) => this.partners = [...creditors, ...debtors]);
    this.subscription.add(paymentsSubscription).add(partnersSubscription);
    this.isLoadingInfoUnits$ = store.select(getInfoUnitsIsLoading);
    this.isLoadingPayments$ = store.select(getPaymentsIsLoading);
  }

  ngOnInit() {
    this.store.dispatch(actions.loadInformationUnits());
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.store.dispatch(CreditorsActions.CreditorsLoad());
    this.store.dispatch(DebtorsActions.DebtorsLoad());
  }

  onSelectInfoUnits(infoUnits: InformationUnit[]) {
    if (infoUnits && infoUnits.length) {
      this.totalAmount = infoUnits.reduce((initAmount, el) => initAmount + el.accounting.totalAmount, 0);
      this.payments = infoUnits.map(item => ({
        informationUnitId: item.id,
        simpleBankAccountId: item.creditorId ? this.getSimpleBankAccountId(item.creditorId) : this.getSimpleBankAccountId(item.debtorId)
      }));
    } else {
      this.totalAmount = null;
    }
  }

  getSimpleBankAccountId(partnerId) {
    // TODO: Change 'id' property to 'simpleBankAccountId' when payments API will work correct
    return this.partners && this.partners.find(partner => partner.id === partnerId).id;
  }

  onSelectPayment(payment) {
    this.selectedPayment = payment[0];
  }

  pay() {
    this.store.dispatch(actions.createPayment({finApiBankAccountId: this.selectedPayment.id, payments: this.payments}));
  }

  onSelectRefObject(refObject) {
    this.selectedRefObject = refObject;
    this.clearSelections();
    this.handleFilterValues(this.selectedRefObject);
  }

  handleFilterValues(refObject) {
    if (refObject) {
      this.filterInfoUnitsValue = {value: [refObject], name: 'refObjectId'};
      this.filterPaymentsValue = {refObjectId: refObject.id};
    } else {
      this.clearFilterValues();
    }
  }

  clearFilterValues() {
    this.filterInfoUnitsValue = null;
    this.filterPaymentsValue = null;
  }

  clearSelections() {
    this.clearSelection.next();
    this.totalAmount = null;
    this.selectedPayment = null;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
