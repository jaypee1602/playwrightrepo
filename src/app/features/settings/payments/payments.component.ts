import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { NotificationService, StoreService } from '@app/core/services';
import {
  getPaymentsAll,
  getPaymentsIsLoading,
  EntityActions,
} from '@app/core/entities';
import { isRefObjectAdmin } from '@app/core/store/user';
import {
  getIsLoadingBankData,
  getIsLoadingRefreshConnection,
} from '@app/features/settings/payments/payments.selectors';
import { PaymentAccount } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ImportBankDialogComponent } from './import-bank-dialog/import-bank-dialog.component';
import * as BankActions from './payments.actions';

@UntilDestroy()
@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss'],
})
export class PaymentsComponent {
  payments: PaymentAccount[] = [];

  isLoading$: Observable<boolean>;

  isLoadingBankData: boolean;

  isLoadingRefreshConnection$: Observable<boolean>;

  isUserRefObjectAdmin$: Observable<boolean>;

  snackBarRef: MatSnackBarRef<any>;

  groupedBookingAccounts: {
    bankName: string;
    bankConnectionId: string;
    payments: PaymentAccount[];
  }[] = [];

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private storeService: StoreService,
    private notificationService: NotificationService,
  ) {
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        this.payments = [...payments];
        this.groupBookingAccounts(this.payments);
      });
    this.isLoading$ = this.store.select(getPaymentsIsLoading);
    this.store
      .select(getIsLoadingBankData)
      .pipe(untilDestroyed(this))
      .subscribe((isLoadingBankData) => {
        this.isLoadingBankData = isLoadingBankData;
        if (isLoadingBankData) {
          this.snackBarRef = this.notificationService.openRequestNotification();
        } else if (this.snackBarRef) {
          this.snackBarRef.dismiss();
        }
      });
    this.isLoadingRefreshConnection$ = this.store.select(
      getIsLoadingRefreshConnection,
    );
    this.isUserRefObjectAdmin$ = this.store.select(isRefObjectAdmin);
    this.checkForCallbackAfterAuth();
  }

  groupBookingAccounts(payments) {
    if (payments && !payments.length) {
      return;
    }

    const newPayments = [...payments];
    const groups = newPayments.reduce((result, curr) => {
      result[curr.bankConnection.id] = result[curr.bankConnection.id] || [];
      result[curr.bankConnection.id] = [
        ...result[curr.bankConnection.id],
        curr,
      ];
      return result;
    }, {});

    // add array format
    this.groupedBookingAccounts = Object.keys(groups).map(
      (bankConnectionId) => ({
        bankName: groups[bankConnectionId][0].bankConnection.bankName,
        bankConnectionId,
        payments: groups[bankConnectionId],
      }),
    );
  }

  importBank(bankId) {
    this.store.dispatch(BankActions.ImportBank({ bankId }));
  }

  getBankData(id) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      queryParamsHandling: '',
    });
    this.store.dispatch(BankActions.LoadBankData({ id }));
  }

  openDialog() {
    const dialogRef = this.dialog.open(ImportBankDialogComponent, {
      width: '550px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.onImportBank
      .pipe(untilDestroyed(this))
      .subscribe(({ bankId }) => this.importBank(bankId));
    dialogRef
      .afterClosed()
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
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

  refreshBankConnection(id) {
    this.store.dispatch(BankActions.RefreshBankConnection({ id }));
  }

  onEditPayment(payment: {
    id: number;
    aliasName: string;
    refObjectId: number;
  }) {
    const { id, aliasName, refObjectId } = payment;
    this.store.dispatch(
      EntityActions.PaymentsActions.UpdatePayment({
        id,
        aliasName,
        refObjectId,
      }),
    );
  }
}
