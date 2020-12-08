import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {MatDialog} from '@angular/material';
import {StoreService} from '@app/core/services';
import * as BankActions from './payments.actions';
import {getPaymentsAll, getPaymentsIsLoading, EntityActions} from '@app/core/entities';
import {getIsLoadingBankData} from '@app/features/settings/payments/payments.selectors';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {PaymentAccount} from '@app/core/models';

@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit, OnDestroy {

  payments: PaymentAccount[] = [];
  isLoading$: Observable<boolean>;
  isLoadingBankData$: Observable<boolean>;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private storeService: StoreService,
  ) {
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => this.payments = payments));
    this.subscription.add(routeSubscription).add(paymentsSubscription);
    this.isLoading$ = this.store.select(getPaymentsIsLoading);
    this.isLoadingBankData$ = this.store.select(getIsLoadingBankData);
    this.checkForCallbackAfterAuth();
  }

  ngOnInit() {
    this.store.dispatch(EntityActions.PaymentsActions.PaymentsLoad());
  }

  importBank(bankId, refObjectId) {
    this.store.dispatch(BankActions.ImportBank(({refObjectId, bankId})));
  }

  getBankData(id) {
    this.router.navigate([], {relativeTo: this.route, queryParams: {}, queryParamsHandling: ''});
    this.store.dispatch(BankActions.LoadBankData({id}));
  }

  openDialog() {
    const dialogRef = this.dialog.open(ImportBankDialogComponent, {
      width: '550px',
      panelClass: 'dialog-centered'
    });

    const dialogSubscription = dialogRef.componentInstance.onImportBank
      .subscribe(({bankId, refObjectId}) => this.importBank(bankId, refObjectId));
    const dialogSubscriptionClose = dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        this.store.dispatch(BankActions.ClearSearch());
      }
    });
    this.subscription.add(dialogSubscription).add(dialogSubscriptionClose);
  }

  checkForCallbackAfterAuth() {
    const callbackUuid = this.storeService.getPersisted('callbackUuid');
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
