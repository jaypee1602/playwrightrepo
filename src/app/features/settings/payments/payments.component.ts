import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {MatDialog} from '@angular/material';
import {PaymentsActions} from '@app/core/entities/payments';
import * as BankSearchActions from './payments.actions';
import {EntityActions, getPaymentsAll, getPaymentsIsLoading} from '@app/core/entities';
import {ApiService, ConfirmDialogService} from '@app/core/services';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {EditAccountDialogComponent} from './edit-account-dialog/edit-account-dialog.component';
import {PaymentAccount} from '@app/core/models';
import {finalize} from 'rxjs/operators';

interface CallbackData {
  webFormUri: string;
  callbackUri: string;
  uriWithCallback: string;
}

@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit, OnDestroy {

  payments: PaymentAccount[] = [];
  isLoading$: Observable<boolean>;
  selectedPayment: PaymentAccount;
  callbackData: CallbackData;
  refObjectId: number;
  loadingBankData = false;
  filterPaymentsValue: {refObjectId: number};

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.id) {
        this.getData(params.id);
      }
    });
    this.subscription.add(routeSubscription);
    this.isLoading$ = this.store.select(getPaymentsIsLoading);
  }

  ngOnInit() {
    this.store.dispatch(PaymentsActions.PaymentsLoad());
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => this.payments = payments));
    this.subscription.add(paymentsSubscription);
  }

  onSelectPaymentForEdit(payment) {
    this.selectedPayment = payment;

    const dialogRef = this.dialog.open(EditAccountDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: payment
    });

    const dialogSubscription = dialogRef.componentInstance.onUpdatePayment.subscribe(paymentAccount => {
      this.onUpdatePayment(paymentAccount);
    });
    this.subscription.add(dialogSubscription);
  }

  onUpdatePayment(payment) {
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
    }
  }

  onSelectRefObject(refObject) {
    this.refObjectId = refObject.id;
  }

  importBank(bankId) {
    const importBankSubscription = this.apiService.importBank(this.refObjectId, bankId).subscribe(
      res => console.log('res', res),
      errorData => {
        if (errorData.status === 418) {
          this.callbackData = errorData.error;
          const id = errorData.error.callbackUri.split('callback/')[1];
          const url = `${errorData.error.webFormUri}?redirectUrl=${window.location.href}?id=${id}`;
          window.open(url, '_self');
        }
      }
    );
    this.subscription.add(importBankSubscription);
  }

  getData(id) {
    this.loadingBankData = true;
    this.router.navigate([], {relativeTo: this.route, queryParams: {}, queryParamsHandling: ''});
    const getBankDataSubscription = this.apiService.getBankData(id)
      .pipe(finalize(() => this.loadingBankData = false))
      .subscribe(() => this.store.dispatch(PaymentsActions.PaymentsLoad()));
    this.subscription.add(getBankDataSubscription);
  }

  openDialog() {
    const dialogRef = this.dialog.open(ImportBankDialogComponent, {
      width: '550px',
      panelClass: 'dialog-centered'
    });

    const dialogSubscription = dialogRef.componentInstance.onImportBank.subscribe(bankId => this.importBank(bankId));
    const dialogSubscriptionClose = dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        this.store.dispatch(BankSearchActions.clearSearch());
      }
    });
    this.subscription.add(dialogSubscription).add(dialogSubscriptionClose);
  }

  onFilterRefObject(refObject) {
    if (refObject) {
      this.filterPaymentsValue = {refObjectId: refObject.id};
    } else {
      this.filterPaymentsValue = null;
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
