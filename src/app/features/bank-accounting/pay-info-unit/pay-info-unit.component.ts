import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subject, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {ActivatedRoute, Router} from '@angular/router';
import * as actions from '../bank-accounting.actions';
import {InformationUnit, Partner, PaymentAccount, RefObject, StatusToRights, CallbackData} from '@app/core/models';
import {getInfoUnitsIsLoading} from '../bank-accounting.selectors';
import {getInfoUnitsByStatusRange, getPartnersAll, getPaymentsAll, getPaymentsIsLoading} from '@app/core/entities';
import {PaymentsActions} from '@app/core/entities/payments';
import {PartnersActions} from '@app/core/entities/partners';
import {ApiService} from '@app/core/services';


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
  callbackData: CallbackData;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    this.informationUnits$ = this.store.select(getInfoUnitsByStatusRange, {
      min: StatusToRights.INFO_UNIT_APPROVE_PAYMENT,
      max: StatusToRights.INFO_UNIT_PAY
    });
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments =>
      this.paymentAccounts = payments.filter(payment => payment.type === 'Checking')
    ));
    const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => this.partners = partners);
    this.subscription.add(paymentsSubscription).add(partnersSubscription);
    this.isLoadingInfoUnits$ = store.select(getInfoUnitsIsLoading);
    this.isLoadingPayments$ = store.select(getPaymentsIsLoading);

    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.id) {
        this.getData(params.id);
      }
    });
    this.subscription.add(routeSubscription);
  }

  ngOnInit() {
    this.store.dispatch(actions.loadInformationUnits());
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    this.store.dispatch(PartnersActions.PartnersLoad());
  }

  onSelectInfoUnits(infoUnits: InformationUnit[]) {
    if (infoUnits && infoUnits.length) {
      this.totalAmount = infoUnits.reduce((initAmount, el) => initAmount + el.accounting.totalAmount, 0);
      this.payments = infoUnits.map(item => ({
        informationUnitId: item.id,
        simpleBankAccountId: item.partnerId && this.getSimpleBankAccountId(item.partnerId),
        recipient: this.getPartnerName(item.partnerId),
        purpose: item.purpose || item.invoiceNumber
      }));
    } else {
      this.totalAmount = null;
    }
  }

  getSimpleBankAccountId(partnerId) {
    const partner = this.getPartner(partnerId);
    const bankConnection = partner && partner.bankConnections.find(item => item.preferred);
    return bankConnection && bankConnection.id;
  }

  getPartnerName(partnerId) {
    const partner = this.getPartner(partnerId);
    return partner && partner.name;
  }

  getPartner(partnerId) {
    return this.partners && this.partners.find(partner => partner.id === partnerId);
  }

  onSelectPayment(payment) {
    this.selectedPayment = payment[0];
  }

  pay() {
    const createPaymentSubscription = this.apiService.createPayment(this.selectedPayment.id, this.payments).subscribe(
      res => console.log('res', res),
      errorData => {
        if (errorData.status === 418) {
          this.callbackData = errorData.error;
          const id = this.callbackData.callbackUuid;
          const url = `${this.callbackData.webFormUri}?redirectUrl=${window.location.href}?id=${id}`;
          window.open(url, '_self');
        }
      }
    );
    this.subscription.add(createPaymentSubscription);
  }

  onSelectRefObject(refObject) {
    this.selectedRefObject = refObject;
    this.clearSelections();
    this.handleFilterValues(this.selectedRefObject);
  }

  getData(id) {
    this.router.navigate([], {relativeTo: this.route, queryParams: {}, queryParamsHandling: ''});
    const getBankDataSubscription = this.apiService.getBankData(id).subscribe();
    this.subscription.add(getBankDataSubscription);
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
