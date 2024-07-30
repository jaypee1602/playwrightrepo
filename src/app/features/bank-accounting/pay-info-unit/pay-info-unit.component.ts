import { Component, OnDestroy, OnInit } from '@angular/core';
import { combineLatest, Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import {
  NotificationService,
  InfoUnitSummaryService,
  LocalStoreService,
  PartnerService,
} from '@app/shared/services/local';
import { getPaymentsAll } from '@app/store/entities/payments';
import {
  RefObject,
  BankAccount,
  PaymentInstance,
  PaymentsTableFilter,
  State,
  Partner,
} from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getIsLoadingBankData } from '@app/store/banks/banks.selectors';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/shared/constants/store.constants';
import { environment } from 'src/environments/environment';
import { isMyUserAdmin } from '@app/store/my-user';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { PaymentStatus } from '@app/shared/constants';
import { getIsLoadingPaymentProcess } from '@app/store/bank-accounting/bank-accounting.selectors';
import * as actions from '@app/store/bank-accounting/bank-accounting.actions';
import { Actions, ofType } from '@ngrx/effects';
import * as paymentActions from '@app/store/entities/paymentInstance/paymentInstance.actions';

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

  public totalDueAmount: number = null;

  clearSelection: Subject<void> = new Subject();

  bankAccountsByRefObject: BankAccount[];

  isLoadingBankData: boolean;

  public isLoadingPartners$ = this.partnerService.isLoading$;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  selectedPaymentInstances: PaymentInstance[] = [];

  isLoadingPaymentInstances$: Observable<boolean>;

  isLoadingPaymentProcess$: Observable<boolean>;

  paymentInstancesArr: {
    date: string;
    sortProperty?: string;
    sortDirection?: string;
    paymentInstances: PaymentInstance[];
  }[] = [];

  sortPropertyArr: string[] = [];

  sortDirectionArr: string[] = [];

  isBankImportedSuccess: boolean;

  selectedPartner: Partner[] = [];

  public isUserAdmin$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private storeService: LocalStoreService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private notificationService: NotificationService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private partnerService: PartnerService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);

    this.onLoadingBankData();
    this.getBankAccounts();
    this.partnerService.partners$.pipe(untilDestroyed(this)).subscribe((partners: Partner[]) => {
      if (partners?.length) {
        this.getPaymentInstancesSortedByDueDate();
      }
    });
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

    this.actions$.pipe(ofType(paymentActions.PayPaymentInstanceSuccess)).subscribe(() => {
      this.onSelectRefObject(this.selectedRefObject);
    });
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
    combineLatest([
      this.paymentInstanceFacadeService.getPaymentInstancesSortedByDueDate(),
      this.paymentInstanceFacadeService.getPaymentInstanceGroupDates(),
    ])
      .pipe(untilDestroyed(this))
      .subscribe(([paymentInstances, dates]) => {
        if (dates?.length) {
          this.paymentInstancesArr = dates.map((date, index) => ({
            date,
            paymentInstances: paymentInstances[date]?.map((item) => {
              const partner = this.partnerService.getPartnerByID(item.partnerId);
              return { ...item, partner };
            }),
            sortDirection: this.sortDirectionArr[index],
            sortProperty: this.sortPropertyArr[index],
          }));
        }
      });
  }

  onSelectPaymentInstances(row: { paymentInstance: PaymentInstance; checked: boolean }): void {
    if (row.checked) {
      this.selectedPaymentInstances.push(row.paymentInstance);
      const selectedPartner = this.partnerService.getPartnerByID(row.paymentInstance.partner.id);
      if (this.selectedPartner.indexOf(selectedPartner) === -1) {
        this.selectedPartner.push(selectedPartner);
      }
    } else {
      this.selectedPaymentInstances = this.selectedPaymentInstances.filter(
        (item) => item.id !== row.paymentInstance.id,
      );

      if (this.isSelectedPartnerDeletable()) {
        this.selectedPartner = this.selectedPartner.filter(
          (partner) => partner.id !== row.paymentInstance.partner.id,
        );
      }
    }
    if (this.selectedPaymentInstances.length) {
      this.totalDueAmount = this.selectedPaymentInstances.reduce(
        (sum, payment) => sum + payment.totalDueAmount,
        0,
      );
    } else {
      this.totalDueAmount = null;
    }
  }

  private isSelectedPartnerDeletable(): boolean {
    const selectedPartnerIds = new Set(this.selectedPartner.map((partner) => partner.id));
    const isDeletable = !this.selectedPaymentInstances.some((paymentInstance) =>
      selectedPartnerIds.has(paymentInstance.partnerId),
    );

    return isDeletable;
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

  getGroupPagination(index: number) {
    return this.paymentInstanceFacadeService.getPaymentInstanceGroupPagination(index);
  }

  onPaginate(
    { page, size, sortProperty, sortDirection }: PaymentsTableFilter,
    group: { paymentInstances: PaymentInstance[]; date: string },
    index: number,
  ): void {
    this.sortPropertyArr[index] = sortProperty;
    this.sortDirectionArr[index] = sortDirection;
    this.paymentInstanceFacadeService.removePaymentInstances(group.paymentInstances);
    this.paymentInstanceFacadeService.addPaymentInstancesInList(
      {
        page,
        size,
        sortProperty,
        sortDirection,
        refObjectId: this.selectedRefObject?.id,
        status: [PaymentStatus.paymentTo, PaymentStatus.paymentIn, PaymentStatus.paymentFailed],
        dueDateMonth: group.date,
      },
      index,
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedPartner = [];
    this.paymentInstanceFacadeService.paymentsInstanceClear();
    this.selectedRefObject = refObject;
    this.paymentInstanceFacadeService.loadPaymentsGroupDates(this.selectedRefObject?.id, [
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
  }

  clearSelections(): void {
    this.clearSelection.next();
    this.totalDueAmount = null;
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

  public onRevokePaymentInstanceApproval(id: number, i: number): void {
    this.paymentInstanceFacadeService.revokeApprovalPaymentInstance([id], i);
  }

  public onPayPaymentInstance(id: number, i: number): void {
    this.paymentInstanceFacadeService.payPaymentInstance(id, i);
  }

  allPartnerHasIBAN() {
    if (this.selectedPartner.length) {
      return this.selectedPartner.every((partner: Partner) =>
        this.partnerService.getPreferredIban(partner.id),
      );
    }
    return false;
  }
}
