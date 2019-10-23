import {Component, ElementRef, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {PaymentsActions} from '@app/core/entities/payments';
import {EntityActions, getPaymentsAll, getPaymentsIsLoading} from '@app/core/entities';
import {ApiService, ConfirmDialogService} from '@app/core/services';
import * as actions from './payments.actions';
import { Bank } from '@app/core/models';
import { getBanks, getIsLoadingBanks } from './payments.selectors';

interface CallbackData {
  uri: string;
  callbackUri: string;
  uriWithCallback: string;
}

@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit, OnDestroy {

  payments$: Observable<any[]> = null;
  isLoading$: Observable<boolean>;
  banks$: Observable<Bank[]>;
  isBanksLoading$: Observable<boolean>;
  accountTypes: Array<{ id: number; name: string; }> = [
    { id: 1, name: 'Checking' },
    { id: 2, name: 'Savings' },
    { id: 3, name: 'CreditCard' },
    { id: 4, name: 'Security' },
    { id: 5, name: 'Loan' },
    { id: 7, name: 'Membership' },
    { id: 8, name: 'Bausparen' }
  ];
  selectedAccountTypes: number[] = [3];

  paymentName: string;
  selectedPayment: any;
  refObjectId: number;
  selectedBankId: number;
  callbackData: CallbackData;
  loadingBankData = false;
  searchText = '';

  private subscription: Subscription = new Subscription();

  constructor(
    private elementRef: ElementRef,
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.id) {
        this.getData(params.id);
      }
    });
    this.subscription.add(routeSubscription);
    this.banks$ = store.select(getBanks);
    this.isBanksLoading$ = store.select(getIsLoadingBanks);
  }

  ngOnInit() {}

  onSelectPaymentForEdit(payment) {
    this.selectedPayment = payment;
    this.paymentName = payment.name;
  }

  onUpsertPayment(payment) {
    this.store.dispatch(EntityActions.PaymentsActions.UpsertPayment({payment}));
  }

  onDeletePayment(id) {
    const dialogSubscription = this.confirmDialogService
      .open('Wollen Sie die Bankverbindung wirklich löschen?')
      .subscribe(result => {
        if (result) {
          this.store.dispatch(EntityActions.PaymentsActions.DeletePayment({id}));
          this.checkDeletedPayment(id);
        }
      });
    this.subscription.add(dialogSubscription);
  }

  checkDeletedPayment(paymentId) {
    if (this.selectedPayment && this.selectedPayment.id === paymentId) {
      this.selectedPayment = null;
      this.paymentName = null;
    }
  }

  onResetForm() {
    this.paymentName = null;
  }

  onSelectRefObject(refObject) {
    this.refObjectId = refObject.id;
  }

  handleSearchTextChange(searchText: string) {
    this.searchText = searchText;
    this.store.dispatch(actions.searchBanks({ searchText }));
  }

  handleBankSelect(bankId: number) {
    this.selectedBankId = bankId;
  }

  importBank() {
    const importBankSubscription = this.apiService.importBank(this.refObjectId, this.selectedBankId, this.selectedAccountTypes).subscribe(
      res => console.log('res', res),
      errorData => {
        if (errorData.status === 418) {
          this.callbackData = errorData.error;
          const id = errorData.error.callbackUri.split('callback/')[1];
          const url = `${errorData.error.uri}?redirectUrl=${window.location.href}?id=${id}`;
          window.open(url, '_self');
        }
      }
    );
    this.subscription.add(importBankSubscription);
  }

  getData(id) {
    this.loadingBankData = true;
    this.router.navigate([], {relativeTo: this.route, queryParams: {}, queryParamsHandling: ''});
    this.apiService.getBankData(id).subscribe(
      () => {
        this.loadingBankData = false;
        this.store.dispatch(PaymentsActions.PaymentsLoad());
        this.payments$ = this.store.select(getPaymentsAll);
        this.isLoading$ = this.store.select(getPaymentsIsLoading);
      }
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
