import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import Debounce from 'debounce-decorator';
import {MatDialog} from '@angular/material';
import * as BankActions from './payments.actions';
import {getPaymentsAll, getPaymentsIsLoading, EntityActions} from '@app/core/entities';
import {getIsLoadingBankData} from '@app/features/settings/payments/payments.selectors';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {NodeTypeIds, PaymentAccount} from '@app/core/models';

@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit, OnDestroy {

  payments: PaymentAccount[] = [];
  isLoading$: Observable<boolean>;
  isLoadingBankData$: Observable<boolean>;
  refObjectId: number;
  filterPaymentsValue: {refObjectId: number};
  nodeTypeIds = NodeTypeIds;

  private paramId: string;
  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog
  ) {
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.id) {
        this.paramId = params.id;
        this.getBankData(params.id);
      }
    });
    this.subscription.add(routeSubscription);
    this.isLoading$ = this.store.select(getPaymentsIsLoading);
    this.isLoadingBankData$ = this.store.select(getIsLoadingBankData);
  }

  ngOnInit() {
    this.store.dispatch(EntityActions.PaymentsActions.PaymentsLoad());
    const paymentsSubscription = this.store.select(getPaymentsAll).subscribe((payments => this.payments = payments));
    this.subscription.add(paymentsSubscription);
  }

  onSelectRefObject(refObject) {
    this.refObjectId = refObject.id;
    this.getBookingAccounts(this.refObjectId);
  }

  @Debounce(20)
  getBookingAccounts(refObjectId) {
    if (this.paramId) {
      this.store.dispatch(EntityActions.RefObjActions.loadBookingAccounts({refObjectId}));
    }
  }

  importBank(bankId) {
    this.store.dispatch(BankActions.ImportBank(({refObjectId: this.refObjectId, bankId})));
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

    const dialogSubscription = dialogRef.componentInstance.onImportBank.subscribe(bankId => this.importBank(bankId));
    const dialogSubscriptionClose = dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        this.store.dispatch(BankActions.ClearSearch());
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
