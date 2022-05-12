import { Component, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { NotificationService, StoreService } from '@app/core/services';
import { getPaymentsAll, getPaymentsIsLoading, EntityActions } from '@app/core/entities';
import { isMyUserAdmin } from '@app/core/store/my-user';
import {
  getIsLoadingBankData,
  getIsLoadingRefreshConnection,
} from '@app/features/settings/payments/payments.selectors';
import { BankAccount } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import { BankService } from '@app/core/services/bank.service';
import * as BankActions from './payments.actions';

export interface PartialPaymentAccount {
  id: number;
  aliasName: string;
  refObjectId: number;
  customOverdraftLimit: number;
  name?: string;
}

interface PaymentsEntity {
  [id: number]: PartialPaymentAccount;
}

interface CustomEvent {
  returnValue: string;
  preventDefault: () => void;
}

@UntilDestroy()
@Component({
  selector: 'do-payment',
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss'],
})
export class PaymentsComponent {
  payments: BankAccount[] = [];

  isLoading$: Observable<boolean>;

  isLoadingBankData: boolean;

  isLoadingRefreshConnection$: Observable<boolean>;

  isUserAdmin$: Observable<boolean>;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  groupedBookingAccounts: {
    bankName: string;
    bankConnectionId: string;
    payments: BankAccount[];
  }[] = [];

  paymentsEntityFromEdit: PaymentsEntity = {};

  paymentsForSave = [];

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private dialog: MatDialog,
    private storeService: StoreService,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    private bankService: BankService,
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
        this.paymentsForSave = [];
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
    this.isLoadingRefreshConnection$ = this.store.select(getIsLoadingRefreshConnection);
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    this.checkForCallbackAfterAuth();
  }

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event: CustomEvent): CustomEvent {
    if (this.paymentsForSave.length) {
      $event.preventDefault();
      // for legacy browsers that supports customized message
      // eslint-disable-next-line no-param-reassign
      $event.returnValue = 'You have unsaved changes. Do you really want to close the window?';
    }
    return $event;
  }

  groupBookingAccounts(payments: BankAccount[]): void {
    if (payments && !payments.length) {
      return;
    }

    const newPayments = [...payments];
    const groups = newPayments.reduce((result, curr) => {
      // eslint-disable-next-line no-param-reassign
      (result[curr.bankConnection.id] = result[curr.bankConnection.id] || []).push(curr);
      return result;
    }, {});

    // add array format
    this.groupedBookingAccounts = Object.keys(groups).map((bankConnectionId) => ({
      bankName: groups[bankConnectionId][0].bankConnection.bankName,
      bankConnectionId,
      payments: groups[bankConnectionId],
    }));
  }

  getBankData(id: string | number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      queryParamsHandling: '',
    });
    this.store.dispatch(BankActions.LoadBankData({ id }));
  }

  openDialog(): void {
    this.bankService
      .importBank('https://b-backend.do24.eu/api/v1/public/finApi/callbacks')
      .subscribe((val) => console.log(val, 'bankService'));
    // const dialogRef = this.dialog.open(ImportBankDialogComponent, {
    //   width: '550px',
    //   panelClass: 'dialog-centered',
    // });

    // dialogRef.componentInstance.importBank
    //   .pipe(untilDestroyed(this))
    //   .subscribe(({ bankId }) => this.importBank(bankId));
    // dialogRef
    //   .afterClosed()
    //   .pipe(untilDestroyed(this))
    //   .subscribe((result) => {
    //     if (!result) {
    //       this.store.dispatch(BankActions.ClearSearch());
    //     }
    //   });
  }

  checkForCallbackAfterAuth(): void {
    const callbackUuid = this.storeService.getPersisted(STORED_CALLBACK_UUID_KEY);
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

  refreshBankConnection(id: number): void {
    this.store.dispatch(BankActions.RefreshBankConnection({ id }));
  }

  /**
   * Checks payments for saving on payment editing
   * @remarks
   * This method sets alias names to default empty string values, because backend default value is null, but
   * could be saved to empty string also
   * @param payments - list of payment accounts
   */
  onPaymentChange(payments: PartialPaymentAccount[]): void {
    this.paymentsForSave = [];
    const paymentsEntityFromEdit = this.getPaymentsEntityFromEdit(payments);
    Object.values(paymentsEntityFromEdit).forEach((payment: PartialPaymentAccount) => {
      const { id, aliasName, refObjectId, customOverdraftLimit } = payment;
      const initPayment = this.payments.find((item) => item.id === id);
      const name = typeof aliasName === 'string' ? aliasName.trim() : '';
      const initAliasName = initPayment?.aliasName ?? '';
      const isAliasNameChanged = initAliasName !== name;
      const isRefObjectChanged = initPayment?.refObjectId !== refObjectId;
      const isOverdraftChanged = initPayment?.customOverdraftLimit !== customOverdraftLimit;
      if (isRefObjectChanged || isAliasNameChanged || isOverdraftChanged) {
        this.paymentsForSave.push({
          ...payment,
          customOverdraftLimit: customOverdraftLimit
            ? +customOverdraftLimit.toFixed(2)
            : customOverdraftLimit,
        });
      }
    });
  }

  /**
   * Sets object with unique payments
   * @param payments - list of payment accounts
   * @returns The object with unique payment accounts
   * @private
   */
  private getPaymentsEntityFromEdit(payments: PartialPaymentAccount[]): PaymentsEntity {
    payments.forEach((payment) => {
      this.paymentsEntityFromEdit[payment.id] = payment;
    });
    return this.paymentsEntityFromEdit;
  }

  /**
   * Dispatch the action for batch payment accounts update
   */
  saveBankAccounts(): void {
    const payments = this.paymentsForSave;
    this.store.dispatch(EntityActions.PaymentsActions.BatchPaymentsUpdate({ payments }));
  }

  /**
   * Check if there are unsaved changes on page living
   * @see canDeactivatePayments guard for calling this function
   */
  confirmRedirect(): boolean | Observable<boolean> {
    if (this.paymentsForSave.length) {
      return this.confirmDialogService.open('views.dialogues.confirmUnsavedPaymentAccountsChange');
    }
    return true;
  }
}
