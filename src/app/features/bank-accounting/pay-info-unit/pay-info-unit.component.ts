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
import {
  getInfoUnitsByStatusRange,
  getPaymentsAll,
  getPaymentsIsLoading,
  EntityActions,
  getInfoUnitsIsLoading,
} from '@app/core/entities';
import { InformationUnit, CreatePaymentData, RefObject, InfoUnitStatus, BankAccount } from '@app/core/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FilterNames } from '@app/constants';
import { ImportBankDialogComponent } from '@app/features/settings/payments/import-bank-dialog/import-bank-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { getIsLoadingBankData } from '@app/features/settings/payments/payments.selectors';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import * as actions from '../bank-accounting.actions';
import * as BankActions from '../../settings/payments/payments.actions';

@UntilDestroy()
@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html',
  styleUrls: ['./pay-info-unit.component.scss'],
})
export class PayInfoUnitComponent implements OnInit {
  informationUnits$: Observable<InformationUnit[]>;

  paymentAccounts: BankAccount[] = [];

  selectedPayment: BankAccount;

  isLoadingInfoUnits$: Observable<boolean>;

  isLoadingPayments$: Observable<boolean>;

  filterValue: { value: RefObject[]; name: FilterNames };

  selectedRefObject: RefObject;

  totalAmount = null;

  clearSelection: Subject<void> = new Subject();

  payments: CreatePaymentData[];

  bankAccountsByRefObject: BankAccount[];

  isLoadingBankData: boolean;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  selectedPaymentInstances; // test

  paymentInstanceMap = {
    '2021-01': [
      {
        informationUnitId: 1,
        dueDate: '2019-10-28T10:37:04Z',
        partnerName: 'creditor',
        amount: 100,
        currency: 'EUR',
        purpose: 'purpose',
        scheduledPaymentId: null,
      },
      {
        informationUnitId: 2,
        dueDate: '2020-10-28T10:37:04Z',
        partnerName: 'debtor',
        amount: 200,
        currency: 'EUR',
        purpose: 'purpose',
        scheduledPaymentId: 2,
      },
    ],
    '2021-02': [
      {
        informationUnitId: 171,
        dueDate: '2019-10-28T10:37:04Z',
        partnerName: 'creditor',
        amount: 500,
        currency: 'EUR',
        purpose: 'purpose',
        scheduledPaymentId: null,
      },
      {
        informationUnitId: 181,
        dueDate: '2020-10-28T10:37:04Z',
        partnerName: 'debtor',
        amount: 600,
        currency: 'EUR',
        purpose: 'purpose',
        scheduledPaymentId: 4,
      },
    ],
  };

  paymentInstanceArr = Object.keys(this.paymentInstanceMap).map((date) => ({
    date,
    paymentInstances: this.paymentInstanceMap[date],
  }));

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private partnerService: PartnerService,
    private storeService: StoreService,
    private infoUnitSummaryService: InfoUnitSummaryService,
    private dialog: MatDialog,
    private notificationService: NotificationService,
  ) {
    this.onLoadingBankData();
    this.informationUnits$ = this.store.select(getInfoUnitsByStatusRange, {
      min: InfoUnitStatus.PAYMENT_APPROVED,
      max: InfoUnitStatus.PAID,
    });
    this.store
      .select(getPaymentsAll)
      .pipe(untilDestroyed(this))
      .subscribe((payments) => {
        this.paymentAccounts = payments.filter((payment) => payment.type === 'Checking');
      });
    this.isLoadingInfoUnits$ = store.select(getInfoUnitsIsLoading);
    this.isLoadingPayments$ = store.select(getPaymentsIsLoading);

    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.callbackUuid) {
        this.getBankData(params.callbackUuid);
      }
    });
    this.checkForCallbackAfterAuth();
  }

  ngOnInit(): void {
    this.store.dispatch(EntityActions.InfoUnitsActions.loadInfoUnits());
  }

  onSelectPaymentInstances(paymentInstances): void {
    this.selectedPaymentInstances = [...paymentInstances];
    if (paymentInstances && paymentInstances.length) {
      this.totalAmount = paymentInstances.reduce((sum, payment) => sum + payment.amount, 0);
    } else {
      this.payments = [];
      this.totalAmount = null;
    }
  }

  onSelectPayment(bankAccount: BankAccount | null): void {
    this.selectedPayment = bankAccount;
  }

  pay(): void {
    this.store.dispatch(
      actions.createPayment({
        finApiBankAccountId: this.selectedPayment.id,
        payments: this.payments,
      }),
    );
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.clearSelections();
    this.handleFilterValues(this.selectedRefObject);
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

  handleFilterValues(refObject: RefObject): void {
    this.filterValue = refObject ? { value: [refObject], name: FilterNames.refObjectId } : null;
  }

  clearSelections(): void {
    this.clearSelection.next();
    this.totalAmount = null;
    this.selectedPayment = null;
  }

  checkForCallbackAfterAuth(): void {
    const callbackUuid = this.storeService.getPersisted('callbackUuid');
    if (callbackUuid) {
      this.getBankData(callbackUuid);
    }
  }

  getBankAccountsByRefObject(refObject: RefObject): BankAccount[] {
    return this.paymentAccounts.filter((payment) => payment?.refObjectId === refObject?.id);
  }

  openImportBankDialog(): void {
    const dialogRef = this.dialog.open(ImportBankDialogComponent, {
      width: '550px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.importBank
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

  importBank(bankId: number): void {
    this.store.dispatch(
      BankActions.ImportBank({
        bankId,
        refObjectId: this.selectedRefObject?.id,
      }),
    );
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
