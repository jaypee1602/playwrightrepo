import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {MatDialog} from '@angular/material';
import {StoreService} from '@app/core/services';
import * as BankActions from './payments.actions';
import {getPaymentsAll, getPaymentsIsLoading, EntityActions} from '@app/core/entities';
import {getIsLoadingBankData} from '@app/features/settings/payments/payments.selectors';
import {ImportBankDialogComponent} from './import-bank-dialog/import-bank-dialog.component';
import {PaymentAccount} from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class PaymentsComponent implements OnInit {

  payments: PaymentAccount[] = [];
  isLoading$: Observable<boolean>;
  isLoadingBankData$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private storeService: StoreService,
  ) {
    this.route.queryParams
      .pipe(untilDestroyed(this))
      .subscribe( params => {
        if (params.callbackUuid) {
          this.getBankData(params.callbackUuid);
        }
      });
    this.store.select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments => this.payments = payments));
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

    dialogRef.componentInstance.onImportBank
      .pipe(untilDestroyed(this))
      .subscribe(({bankId, refObjectId}) => this.importBank(bankId, refObjectId));
    dialogRef.afterClosed()
      .pipe(untilDestroyed(this))
      .subscribe(result => {
        if (!result) {
          this.store.dispatch(BankActions.ClearSearch());
        }
      });
  }

  checkForCallbackAfterAuth() {
    const callbackUuid = this.storeService.getPersisted('callbackUuid');
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

}
