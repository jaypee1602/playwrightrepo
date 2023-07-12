import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService, InfoUnitSummaryService, StoreService } from '@app/core/services';
import { getPaymentsAll } from '@app/core/entities';
import { RefObject, BankAccount, PaymentInstance } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getIsLoadingBankData } from '@app/features/settings/payments/payments.selectors';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import { environment } from 'src/environments/environment';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { PaymentStatus } from '@app/constants';
import * as actions from '../bank-accounting.actions';
import { getIsLoadingPaymentProcess } from '../bank-accounting.selectors';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss'],
})
export class PayInfoUnitComponent implements OnInit, OnDestroy {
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

  isLoadingPaymentProcess$: Observable<boolean>;

  paymentInstancesArr: { date: string; paymentInstances: PaymentInstance[] }[] = [];

  isBankImportedSuccess: boolean;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private storeService: StoreService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private notificationService: NotificationService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.onLoadingBankData();
    this.getBankAccounts();
    this.getPaymentInstancesSortedByDueDate();
    this.isLoadingPaymentInstances$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.isLoadingPaymentProcess$ = this.store.select(getIsLoadingPaymentProcess); // move to facade service
    // check if it work
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    // check if it work
    this.checkForCallbackAfterAuth();
  }

  public ngOnDestroy(): void {
    this.paymentInstanceFacadeService.clearPaymentInstance();
  }

  public getBankAccounts(): void {
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        this.bankAccounts = payments.filter((payment) => payment.type === 'Checking');
      });
  }

  public getPaymentInstancesSortedByDueDate(): void {
    this.paymentInstanceFacadeService
      .getpaymentInstancesSortedByDueDate()
      .pipe(untilDestroyed(this))
      .subscribe((paymentInstances) => {
        if (paymentInstances) {
          this.paymentInstancesArr = Object.keys(paymentInstances).map((date) => ({
            date,
            paymentInstances: paymentInstances[date],
          }));
          this.refreshSelectedPayments();
        }
      });
  }

  public refreshSelectedPayments() {
    let allPaymentInstancesArr = [];
    this.paymentInstancesArr.forEach((x) => (allPaymentInstancesArr = [...x.paymentInstances]));
    this.selectedPaymentInstances = this.selectedPaymentInstances.filter((selectedPayment) =>
      allPaymentInstancesArr.some((payment) => payment.id === selectedPayment.id),
    );
    this.totalAmount = this.selectedPaymentInstances.reduce((sum, payment) => sum + payment.totalAmount, 0);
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
        callbackUrlBasePath: environment.api().baseUrl,
        finApiBankAccountId: this.selectedBankAccount.id,
        positions: this.selectedPaymentInstances.map((item) => {
          const { id, purpose } = item;
          return { paymentInstanceId: id, purpose };
        }),
      }),
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.paymentInstanceFacadeService.loadPaymentsGroupDates(this.selectedRefObject?.id, [
      PaymentStatus.paymentTo,
      PaymentStatus.paymentIn,
      PaymentStatus.paymentFailed,
    ]);
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(this.selectedRefObject?.id, [
      PaymentStatus.paymentTo,
      PaymentStatus.paymentIn,
      PaymentStatus.paymentFailed,
    ]);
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
    this.selectedPaymentInstances = [];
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

  public onDisplaySummary(infoUnitId: number): void {
    this.infoUnitSummaryService.openSummaryDialogById(infoUnitId);
  }

  public onRevokePaymentInstanceApproval(id: number): void {
    this.paymentInstanceFacadeService.revokeApprovalPaymentInstance([id]);
  }

  public onPayPaymentInstance(id: number): void {
    this.paymentInstanceFacadeService.payPaymentInstance(id);
  }
}
