import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import {
  NotificationService,
  InfoUnitSummaryService,
  LocalStoreService,
  PartnerService,
} from '@app/shared/services/local';
import { getPaymentsAll } from '@app/store/entities/payments';
import { RefObject, BankAccount, State } from '@app/shared/models';

import { Partner } from '@app/shared/grapql/graphql-types/partner.type';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getIsLoadingBankData } from '@app/store/banks/banks.selectors';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/shared/constants/store.constants';
import { isMyUserAdmin } from '@app/store/my-user';
import { PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { getIsLoadingPaymentProcess } from '@app/store/bank-accounting/bank-accounting.selectors';
import * as actions from '@app/store/bank-accounting/bank-accounting.actions';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { PartnerGraphqlService } from '@app/shared/services/graphql/partner.graphql.service';
import {
  GroupedPaymentInstance,
  PageChangeEmit,
  PaymentInstanceConnectionNew,
  PaymentInstanceGraphql,
  PaymentInstanceOrderBy,
  PaymentInstanceStatus,
} from '@app/shared/grapql/graphql-types';
import { PageOrderMate, PageType } from '@app/shared/grapql/graphql-types/general.type.type';
import { Sort } from '@angular/material/sort';
import { PaymentInstanceApiService } from '@app/shared/services/api';
import { TranslateService } from '@ngx-translate/core';
import { Actions, ofType } from '@ngrx/effects';
import { PartnersActions } from '@app/store/entities/partners';
import { environment } from '../../../../environments/environment';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss'],
})
export class PayInfoUnitComponent implements OnInit, OnDestroy {
  public bankAccounts: BankAccount[] = [];

  public selectedBankAccount: BankAccount;

  public selectedRefObject: RefObject;

  public totalDueAmount: number = null;

  public clearSelection = new Subject<void>();

  public bankAccountsByRefObject: BankAccount[];

  public isLoadingBankData: boolean;

  public snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  public selectedPaymentInstances: PaymentInstanceGraphql[] = [];

  public selectedGroup: GroupedPaymentInstance[] = [];

  public isLoadingPaymentProcess$: Observable<boolean>;

  public paymentInstancesArr: GroupedPaymentInstance[] = [];

  public selectedPartner: Partner[] = [];

  public isUserAdmin$: Observable<boolean>;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private storeService: LocalStoreService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private notificationService: NotificationService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private paymentInstanceService: PaymentInstanceApiService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    private partnerGraphqlService: PartnerGraphqlService,
    private partnerService: PartnerService,
    private translate: TranslateService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);

    this.onLoadingBankData();
    this.getBankAccounts();
    this.isLoadingPaymentProcess$ = this.store.select(getIsLoadingPaymentProcess); // move to facade service
    // check if it work
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    // check if it work
    this.checkForCallbackAfterAuth();

    this.actions$.pipe(ofType(PartnersActions.UpsertPartnerSuccess), untilDestroyed(this)).subscribe(() => {
      this.paymentInstanceGraphqlService.fetchPaymentPageQueries();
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

  updateOrAddPaymentInstance(paymentInstance) {
    const index = this.selectedPaymentInstances.findIndex((item) => item.id === paymentInstance.id);
    if (index !== -1) {
      this.selectedPaymentInstances[index] = paymentInstance;
    } else {
      this.selectedPaymentInstances.push(paymentInstance);
    }
  }

  onSelectPaymentInstances(
    row: { paymentInstance: PaymentInstanceGraphql; checked: boolean },
    paymentGroup: GroupedPaymentInstance,
  ): void {
    if (row.checked) {
      this.updateOrAddPaymentInstance(row.paymentInstance);
      if (this.selectedGroup.indexOf(paymentGroup) === -1) {
        this.selectedGroup.push(paymentGroup);
      }
    } else {
      this.selectedGroup = this.selectedGroup.filter((group) => group.date !== paymentGroup.date);
      this.selectedPaymentInstances = this.selectedPaymentInstances.filter(
        (item) => item.id !== row.paymentInstance.id,
      );
    }

    // make selectedPartners unique
    const selectedPaymentsPartner = this.selectedPaymentInstances.map((payment) => payment.document.partner);
    this.selectedPartner = [];
    this.selectedPartner = selectedPaymentsPartner.filter(
      (value, index, self) => index === self.findIndex((t) => t.id === value.id),
    );

    // count totalDueAmount
    if (this.selectedPaymentInstances.length) {
      this.totalDueAmount = this.selectedPaymentInstances.reduce(
        (sum, payment) => sum + payment.financialAccounting.totalDueAmount,
        0,
      );
    } else {
      this.totalDueAmount = null;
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
          const { id, document } = item;
          const { invoiceNumber } = document;
          return { paymentInstanceId: Number(id), purpose: invoiceNumber };
        }),
      }),
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.getMonthYears();
    this.clearSelections();
    this.bankAccountsByRefObject = this.getBankAccountsByRefObject(this.selectedRefObject);
  }

  getMonthYears() {
    this.paymentInstanceGraphqlService
      .getYearsMonth({ unitId: this.selectedRefObject.id.toString() })
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.getPaymentInstances(result);
      });
  }

  getPaymentInstances(months: string[], pageEmit?: PageChangeEmit, sortData?: Sort): void {
    months.forEach((month) => {
      this.paymentInstanceGraphqlService
        .getPaymentInstances({
          unitId: this.selectedRefObject.id.toString(),
          dueDate: month,
          minStatus: PaymentInstanceStatus.PAYMENT_APPROVED,
          maxStatus: PaymentInstanceStatus.PAYMENT_FAILED,
          orderBy: sortData ? (sortData.active as PaymentInstanceOrderBy) : undefined,
          pageContext: {
            pageSize: 10,
            cursor: pageEmit ? pageEmit.cursor : null,
            pageType: pageEmit ? pageEmit.pageType : PageType.Next,
            pageOrder: sortData ? PageOrderMate[sortData?.direction] : undefined,
          },
        })
        .pipe(untilDestroyed(this))
        .subscribe((res) => {
          if (res?.paymentInstances) {
            this.generatePaymentInstancesArr(res?.paymentInstances, month, sortData);
          }
        });
    });
  }

  generatePaymentInstancesArr(
    paymentInstanceConnection: PaymentInstanceConnectionNew,
    date,
    sortData: Sort,
  ): void {
    const isUpdate = this.paymentInstancesArr.some((item) => item.date === date);
    if (isUpdate) {
      if (paymentInstanceConnection?.edges.length === 0) {
        this.paymentInstancesArr = this.paymentInstancesArr.filter((item) => item.date !== date);
        return;
      }
      this.paymentInstancesArr = this.paymentInstancesArr.map((item) => {
        if (item.date === date) {
          return {
            ...item,
            paymentInstances: paymentInstanceConnection?.edges.map((edge) => edge.node),
            pageInfo: paymentInstanceConnection?.pageInfo,
            sortData,
          };
        }
        return item;
      });
      return;
    }
    this.paymentInstancesArr.push({
      date,
      paymentInstances: paymentInstanceConnection?.edges.map((edge) => edge.node),
      pageInfo: paymentInstanceConnection?.pageInfo,
      sortData: undefined,
      historyCursor: [null],
    });
    this.paymentInstancesArr.sort((a, b) => {
      const dateA = new Date(`${a.date}-01`);
      const dateB = new Date(`${b.date}-01`);
      return dateA.getTime() - dateB.getTime();
    });
  }

  getBankData(id: number | string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      queryParamsHandling: '',
    });
  }

  clearSelections(): void {
    this.selectedPartner = [];
    this.paymentInstancesArr = [];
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

  public onRevokePaymentInstanceApproval(id: number, group: GroupedPaymentInstance): void {
    this.paymentInstanceService
      .revokePaymentInstanceApproval([id])
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.notificationService.open(
          this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
        );
        this.paymentInstanceGraphqlService.fetchPaymentPageQueries(
          group,
          group.paymentInstances.length === 1,
        );
      });
  }

  public onPayPaymentInstance(id: number, group: GroupedPaymentInstance): void {
    this.paymentInstanceService
      .payPaymentInstance(id)
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.notificationService.open(
          this.translate.instant('views.notifications.journalEntryDeleteSuccess'),
        );
        this.paymentInstanceGraphqlService.fetchPaymentPageQueries(
          group,
          group.paymentInstances.length === 1,
        );
      });
  }

  allPartnerHasIBAN() {
    if (this.selectedPartner.length) {
      return this.selectedPartner.every((partner: Partner) =>
        this.partnerService.getPreferredIban(Number(partner.id)),
      );
    }
    return false;
  }

  onPageChange(pageEmit: PageChangeEmit, group: GroupedPaymentInstance): void {
    this.paymentInstanceGraphqlService.clearPaymentPageQueries();

    group.historyCursor.push(group.pageInfo.endCursor);
    this.getPaymentInstances([group.date], pageEmit, group.sortData);
  }

  onSortChange($event: Sort, date: string) {
    this.getPaymentInstances([date], undefined, $event);
  }
}
