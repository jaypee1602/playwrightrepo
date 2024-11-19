import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { Store } from '@ngrx/store';
import { ActivatedRoute, Router } from '@angular/router';
import { NotificationService, InfoUnitSummaryService, LocalStoreService } from '@app/shared/services/local';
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

  public clearSelection: Subject<void> = new Subject();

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

    this.actions$.pipe(ofType(PartnersActions.UpsertPartnerSuccess)).subscribe(() => {
      this.selectedGroup.forEach((group) => {
        this.getPaymentInstances([group.date], group.pageEmit, group.sortData, true);
      });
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

  onSelectPaymentInstances(
    row: { paymentInstance: PaymentInstanceGraphql; checked: boolean },
    paymentGroup: GroupedPaymentInstance,
  ): void {
    if (row.checked) {
      this.selectedPaymentInstances.push(row.paymentInstance);
      const selectedPartner = this.partnerGraphqlService.getPartnerByID(
        row.paymentInstance.document.partnerId,
      );
      if (this.selectedPartner.indexOf(selectedPartner) === -1) {
        this.selectedPartner.push(selectedPartner);
      }
      if (this.selectedGroup.indexOf(paymentGroup) === -1) {
        this.selectedGroup.push(paymentGroup);
      }
    } else {
      this.selectedGroup = this.selectedGroup.filter((group) => group.date !== paymentGroup.date);
      this.selectedPaymentInstances = this.selectedPaymentInstances.filter(
        (item) => item.id !== row.paymentInstance.id,
      );

      if (this.isSelectedPartnerDeletable()) {
        this.selectedPartner = this.selectedPartner.filter(
          (partner) => partner.id !== row.paymentInstance.document.partnerId,
        );
      }
    }
    if (this.selectedPaymentInstances.length) {
      this.totalDueAmount = this.selectedPaymentInstances.reduce(
        (sum, payment) => sum + payment.financialAccounting.totalDueAmount,
        0,
      );
    } else {
      this.totalDueAmount = null;
    }
  }

  private isSelectedPartnerDeletable(): boolean {
    const selectedPartnerIds = new Set(this.selectedPartner.map((partner) => partner.id));
    const isDeletable = !this.selectedPaymentInstances.some((paymentInstance) =>
      selectedPartnerIds.has(String(paymentInstance.document.partnerId)),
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
      .subscribe((result) => {
        this.getPaymentInstances(result);
      });
  }

  getPaymentInstances(months, pageEmit?: PageChangeEmit, sortData?: Sort, strictUpdate = false): void {
    months.forEach((month) => {
      this.paymentInstanceGraphqlService
        .getPaymentInstances({
          unitId: this.selectedRefObject.id.toString(),
          dueDate: month,
          minStatus: PaymentInstanceStatus.PAYMENT_APPROVED,
          maxStatus: PaymentInstanceStatus.PAYMENT_FAILED,
          orderBy: sortData ? (sortData.active as PaymentInstanceOrderBy) : undefined,
          pageContext: {
            pageSize: 2,
            cursor: pageEmit ? pageEmit.cursor : null,
            pageType: pageEmit ? pageEmit.pageType : PageType.Next,
            pageOrder: sortData ? PageOrderMate[sortData?.direction] : undefined,
          },
        })
        .subscribe((res) => {
          if (res?.paymentInstances) {
            this.generatePaymentInstancesArr(
              res?.paymentInstances,
              month,
              !!pageEmit || !!sortData || strictUpdate,
              sortData,
            );
          }
        });
    });
  }

  generatePaymentInstancesArr(
    paymentInstanceConnection: PaymentInstanceConnectionNew,
    date,
    update,
    sortData: Sort,
  ): void {
    if (update) {
      if (paymentInstanceConnection?.edges.length === 0) {
        this.paymentInstancesArr = this.paymentInstancesArr.filter((item) => item.date !== date);
        return;
      }
      this.paymentInstancesArr = this.paymentInstancesArr.map((item) => {
        if (item.date === date) {
          return {
            ...item,
            paymentInstances: paymentInstanceConnection?.edges
              .map((edge) => edge.node)
              .map((item2) => {
                const partner = this.partnerGraphqlService.getPartnerByID(item2.document.partnerId);
                return { ...item2, partner };
              }),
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
      paymentInstances: paymentInstanceConnection?.edges
        .map((edge) => edge.node)
        .map((item2) => {
          const partner = this.partnerGraphqlService.getPartnerByID(item2.document.partnerId);
          return { ...item2, partner };
        }),
      pageInfo: paymentInstanceConnection?.pageInfo,
      sortData: undefined,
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

  public onRevokePaymentInstanceApproval(id: number, paymentGroup: GroupedPaymentInstance): void {
    this.paymentInstanceService.revokePaymentInstanceApproval([id]).subscribe(() => {
      this.notificationService.open(this.translate.instant('views.notifications.journalEntryDeleteSuccess'));
      this.getPaymentInstances([paymentGroup.date], paymentGroup.pageEmit, paymentGroup.sortData, true);
    });
  }

  public onPayPaymentInstance(id: number, paymentGroup: GroupedPaymentInstance): void {
    this.paymentInstanceService.payPaymentInstance(id).subscribe(() => {
      this.notificationService.open(this.translate.instant('views.notifications.journalEntryDeleteSuccess'));
      this.getPaymentInstances([paymentGroup.date], paymentGroup.pageEmit, paymentGroup.sortData, true);
    });
  }

  allPartnerHasIBAN() {
    if (this.selectedPartner.length) {
      return this.selectedPartner.every((partner: Partner) =>
        this.partnerGraphqlService.getPreferredIban(partner.id),
      );
    }
    return false;
  }

  onPageChange(pageEmit: PageChangeEmit, date: string, sortData: Sort): void {
    this.getPaymentInstances([date], pageEmit, sortData);
  }

  onSortChange($event: Sort, date: string) {
    this.getPaymentInstances([date], undefined, $event);
  }
}
