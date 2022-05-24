import { Component, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute, Router } from '@angular/router';
import {
  NotificationService,
  InfoUnitSummaryService,
  PartnerService,
  StoreService,
} from '@app/core/services';
import { getPaymentsAll } from '@app/core/entities';
import { RefObject, BankAccount, PaymentInstance } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialog } from '@angular/material/dialog';
import { getIsLoadingBankData } from '@app/features/settings/payments/payments.selectors';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import { PaymentInstanceFacadeService } from '@app/core/services/paymentInstance/payment-instance-facade.service';
import { getPaymentInstances, getPaymentInstancesIsLoading } from '../bank-accounting.selectors';
import * as actions from '../bank-accounting.actions';

interface PaymentInstanceAugmented extends PaymentInstance {
  $tableIndex?: number;
}

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss'],
})
export class PayInfoUnitComponent implements OnInit {
  bankAccounts: BankAccount[] = [];

  selectedBankAccount: BankAccount;

  selectedRefObject: RefObject;

  totalAmount = null;

  clearSelection: Subject<void> = new Subject();

  bankAccountsByRefObject: BankAccount[];

  isLoadingBankData: boolean;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  selectedPaymentInstances: any[] = [];

  isLoadingPaymentInstances$: Observable<boolean>;

  paymentInstancesArr: { date: string; paymentInstances: PaymentInstance[] }[] = [];

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private partnerService: PartnerService,
    private storeService: StoreService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private dialog: MatDialog,
    private notificationService: NotificationService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {
    this.onLoadingBankData();
    store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        this.bankAccounts = payments.filter((payment) => payment.type === 'Checking');
      });
    // store
    //   .select(getPaymentInstances)
    //   .pipe(untilDestroyed(this))
    //   .subscribe((paymentInstances) => {
    //     if (paymentInstances) {
    //       this.paymentInstancesArr = Object.keys(paymentInstances).map((date) => ({
    //         date,
    //         paymentInstances: paymentInstances[date],
    //       }));
    //     }
    //   });
    this.paymentInstanceFacadeService
      .getpaymentInstancesSortedByDueDate()
      .pipe(untilDestroyed(this))
      .subscribe((paymentInstances) => {
        if (paymentInstances) {
          this.paymentInstancesArr = Object.keys(paymentInstances).map((date) => ({
            date,
            paymentInstances: paymentInstances[date],
          }));
        }
      });

    this.isLoadingPaymentInstances$ = store.select(getPaymentInstancesIsLoading);

    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    this.checkForCallbackAfterAuth();
  }

  ngOnInit(): void {
    if (!this.selectedRefObject) {
      // this.store.dispatch(actions.loadPaymentInstances({ refObjectId: null }));
    }
  }

  onSelectPaymentInstances(paymentInstances: any[], tableIndex: number): void {
    this.selectedPaymentInstances = this.selectedPaymentInstances.filter(
      (item) => item.$tableIndex !== tableIndex,
    );
    const paymentInstancesWithTableIndex = paymentInstances.map((item) => ({
      ...item,
      $tableIndex: tableIndex,
    }));
    this.selectedPaymentInstances.push(...paymentInstancesWithTableIndex);
    if (this.selectedPaymentInstances.length) {
      this.totalAmount = this.selectedPaymentInstances.reduce((sum, payment) => sum + payment.totalAmount, 0);
    } else {
      this.totalAmount = null;
    }
  }

  onSelectPayment(bankAccount: BankAccount | null): void {
    this.selectedBankAccount = bankAccount;
  }

  pay(): void {
    this.store.dispatch(
      actions.createPayment({
        finApiBankAccountId: this.selectedBankAccount.id,
        positions: this.selectedPaymentInstances.map((item: PaymentInstanceAugmented) => {
          const { informationUnitId, scheduledPaymentId, purpose } = item;
          return { informationUnitId, scheduledPaymentId, purpose };
        }),
      }),
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    // this.store.dispatch(actions.loadPaymentInstances({ refObjectId: this.selectedRefObject?.id }));
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(
      this.selectedRefObject?.id,
      'PAYMENT_APPROVED',
    );
    this.clearSelections();
    this.bankAccountsByRefObject = this.getBankAccountsByRefObject(this.selectedRefObject);
  }

  getBankData(id: number | string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      queryParamsHandling: '',
    });
    this.store.dispatch(actions.loadBankData({ id }));
  }

  clearSelections(): void {
    this.clearSelection.next();
    this.totalAmount = null;
    this.selectedBankAccount = null;
  }

  checkForCallbackAfterAuth(): void {
    const callbackUuid = this.storeService.getPersisted(STORED_CALLBACK_UUID_KEY);
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

  getBankAccountsByRefObject(refObject: RefObject): BankAccount[] {
    return this.bankAccounts.filter((payment) => payment?.refObjectId === refObject?.id);
  }

  onLoadingBankData() {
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
  }

  onDisplaySummary(infoUnitId: number): void {
    this.infoUnitSummaryService.openSummaryDialogById(infoUnitId);
  }
}
