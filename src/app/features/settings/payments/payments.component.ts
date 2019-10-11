import {Component, ElementRef, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {PaymentsActions} from '@app/core/entities/payments';
import {EntityActions, getPaymentsAll, getPaymentsIsLoading} from '@app/core/entities';
import {ApiService, ConfirmDialogService} from '@app/core/services';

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
  paymentName: string;
  selectedPayment: any;
  refObjectId: number;
  callbackData: CallbackData;
  loadingBankData = false;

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
  }

  ngOnInit() {
  }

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

  importBank() {
    const bankId = 277672; // test bank id
    const importBankSubscription = this.apiService.importBank(this.refObjectId, bankId).subscribe(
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
