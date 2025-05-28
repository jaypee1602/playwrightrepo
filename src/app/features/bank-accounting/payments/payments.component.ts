import { Component, computed, HostListener, signal, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { finalize, forkJoin, Observable } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBarRef } from '@angular/material/snack-bar';
import {
  NotificationService,
  LocalStoreService,
  ConfirmDialogService,
  FinApiService,
  UtilsService,
} from '@app/shared/services/local';
import { isMyUserAdmin } from '@app/store/my-user';
import { getIsLoadingBankData, getIsLoadingRefreshAllConnections } from '@app/store/banks/banks.selectors';
import { BankAccount, RefObject, State } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { RequestNotificationComponent } from '@app/shared/components/notifications/request-notification/request-notification.component';
import { STORED_CALLBACK_UUID_KEY } from '@app/shared/constants/store.constants';
import { TranslateService } from '@ngx-translate/core';
import {
  ActionItemsApiService,
  BankAccountsApiService,
  BankApiService,
  RefObjectsApiService,
} from '@app/shared/services/api';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { BankConnectionType } from '@app/shared/grapql/graphql-types/bank.type';
import { PaymentsGridComponent } from '@app/features/bank-accounting/payments/payments-grid/payments-grid.component';
import { ActionItem, ActionItemsEnum } from '@app/shared/models/actionItems.model';
import { ActionItemsFacadeService } from '@app/shared/services/facade';

export interface PartialPaymentAccount {
  id: number;
  aliasName: string;
  refObjectId: number;
  customOverdraftLimit: number;
  name?: string;
}

type PaymentsEntity = Record<number, PartialPaymentAccount>;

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
  isUserAdmin$: Observable<boolean>;

  isLoading: boolean;

  snackBarRef: MatSnackBarRef<RequestNotificationComponent>;

  groupedBookingAccounts: {
    bankName: string;
    bankConnectionId: string;
    payments: BankAccount[];
  }[] = [];

  paymentsEntityFromEdit: PaymentsEntity = {};

  paymentsForSave = [];

  public isRefreshAllConnectionsLoading$ = this.store.select(getIsLoadingRefreshAllConnections);

  refObjects = signal<RefObject[]>([]);

  bankConnections = signal<BankConnectionType[]>([]);

  selectedBankConnection: BankConnectionType;

  selectedBankId: number;

  webFormUri: string;

  refreshLoader: boolean;

  warningItem = signal<ActionItem>(undefined);

  isWarningVisible = computed(
    () =>
      this.warningItem()?.actionItemType === this.actionItemsEnum.SAVE_BANK_LOGIN ||
      this.warningItem()?.actionItemType === this.actionItemsEnum.RENEW_BANK_LOGIN,
  );

  protected readonly actionItemsEnum = ActionItemsEnum;

  public isTriggerLoginLoading = signal(false);

  @ViewChild('gridComponent') gridComponent: PaymentsGridComponent;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
    private router: Router,
    private storeService: LocalStoreService,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private refObjectsApiService: RefObjectsApiService,
    private bankAccountsGraphqlService: BankAccountsGraphqlService,
    private bankAccountsApiService: BankAccountsApiService,
    private actionItemsFacadeService: ActionItemsFacadeService,
    private actionItemsApiService: ActionItemsApiService,
    private finApiService: FinApiService,
    private bankApiService: BankApiService,
    private utilsService: UtilsService,
  ) {
    this.loadActionItems();
    this.route.queryParams.pipe(untilDestroyed(this)).subscribe((params) => {
      if (params.bankId) {
        this.selectedBankId = +params.bankId;
      }
      this.getAllRefObject();
    });

    this.store
      .select(getIsLoadingBankData)
      .pipe(untilDestroyed(this))
      .subscribe((isLoadingBankData) => {
        if (isLoadingBankData) {
          this.snackBarRef = this.notificationService.openRequestNotification();
        } else if (this.snackBarRef) {
          this.snackBarRef.dismiss();
        }
      });
    this.isUserAdmin$ = this.store.select(isMyUserAdmin);
    this.checkForCallbackAfterAuth();
  }

  @HostListener('window:beforeunload', ['$event'])
  @HostListener('window:pagehide', ['$event'])
  handleUnload($event: CustomEvent): CustomEvent {
    if (this.paymentsForSave.length) {
      $event.preventDefault();
      // for legacy browsers that supports customized message

      $event.returnValue = this.translateService.instant('views.payment.unloadMessage');
    }
    return $event;
  }

  private setWarningActionItem(actionItems: ActionItem[]): void {
    const saveBankLoginActionItem = actionItems.find(
      (actionItem) => actionItem.actionItemType === ActionItemsEnum.SAVE_BANK_LOGIN,
    );

    if (saveBankLoginActionItem) {
      this.warningItem.set(saveBankLoginActionItem);
    } else {
      const renewBankLoginActionItem = actionItems.find(
        (actionItem) => actionItem.actionItemType === ActionItemsEnum.RENEW_BANK_LOGIN,
      );
      if (renewBankLoginActionItem) {
        this.warningItem.set(renewBankLoginActionItem);
      }
    }
  }

  public loadActionItems(): void {
    this.actionItemsFacadeService
      .selectActionItems()
      .pipe(untilDestroyed(this))
      .subscribe((actionItems: ActionItem[]) => {
        if (actionItems?.length) {
          this.setWarningActionItem(actionItems);
          // we might not need this
          // if (this.warningItem()?.id) {
          //   this.actionItemsApiService
          //     .actionItemTriggerBankLogin(this.warningItem()?.id)
          //     .pipe(untilDestroyed(this))
          //     .subscribe((res: { webFormUri: string }) => {
          //       this.webFormUri = res?.webFormUri;
          //     });
          // }
        }
      });
  }

  private triggerBankLogin(): Observable<{ webFormUri?: string }> {
    return this.actionItemsApiService.actionItemTriggerBankLogin(this.warningItem()?.id);
  }

  public logInBank(): void {
    this.isTriggerLoginLoading.set(true);

    this.triggerBankLogin()
      .pipe(
        untilDestroyed(this),
        finalize(() => this.isTriggerLoginLoading.set(false)),
      )
      .subscribe((response) => {
        if (response?.webFormUri) {
          this.redirectToWebForm(response.webFormUri);
        }
      });
  }

  private redirectToWebForm(webFormUri: string): void {
    this.finApiService.redirectToWebForm(webFormUri);
  }

  private getAllRefObject() {
    this.isLoading = true;
    this.refObjectsApiService.getAllRefObjects().subscribe((res) => {
      this.refObjects.update(() => res);
      this.getBankConnections();
    });
  }

  protected redirectToBank(id = this.bankConnections()[0]?.id) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { bankId: id },
      queryParamsHandling: 'merge',
    });
  }

  private getBankConnections() {
    this.bankAccountsGraphqlService.bankAccountById(this.selectedBankId?.toString()).subscribe((res) => {
      this.bankConnections.update(() => res);
      this.isLoading = false;
      this.selectedBankConnection = this.bankConnections().find(
        (connection) => +connection.id === this.selectedBankId,
      );
      this.setBankImportNotificationState();
      if (!this.selectedBankId && this.bankConnections().length > 0) {
        this.redirectToBank();
      }
    });
  }

  private setBankImportNotificationState(): void {
    const banksCurrentAmount = this.storeService.getPersisted('banksImporting');
    if (banksCurrentAmount) {
      if (+banksCurrentAmount === this.bankConnections().length) {
        this.notificationService.openRequestNotification();
      } else {
        this.notificationService.closeBankRequestNotification(true);
      }
    }
  }

  checkForCallbackAfterAuth(): void {
    const callbackUuid = this.storeService.getPersisted(STORED_CALLBACK_UUID_KEY);
    if (callbackUuid) {
      this.redirectToBank(callbackUuid);
    }
  }

  /**
   * get from Form only dirty values
   */
  getDirtyValues(form = this.gridComponent?.paymentsFormArray): BankAccount[] {
    const dirtyValues = [];
    form?.controls.forEach((control) => {
      if (control.dirty) {
        dirtyValues.push(control.value);
      }
    });

    return dirtyValues;
  }

  /**
   * send request to save bank accounts
   */
  saveBankAccounts(): void {
    forkJoin(
      this.getDirtyValues().map((values) => {
        return this.bankAccountsApiService.updatePaymentAccount(
          +values.id,
          values.aliasName,
          values.refObjectId,
        );
      }),
    ).subscribe(() => {
      this.gridComponent.tableForm.markAsPristine();
      this.getBankConnections();
      this.notificationService.open('notifications.save');
    });
  }

  async warningBeforeSave(): Promise<void> {
    const result = await this.confirmDialogService
      .open(
        'views.payment.reAssignTitle',
        'views.payment.reAssignButton',
        undefined,
        'dialog-danger',
        'views.payment.reAssignText',
      )
      .toPromise();
    if (result) {
      this.saveBankAccounts();
    }
  }

  /**
   * Check if there are unsaved changes on page living
   * @see canDeactivatePayments guard for calling this function
   */
  confirmRedirect(): boolean | Observable<boolean> {
    if (this.getDirtyValues().length) {
      return this.confirmDialogService.open('views.dialogues.confirmUnsavedPaymentAccountsChange');
    }
    return true;
  }

  onRefresh() {
    this.refreshLoader = true;
    this.bankApiService.refreshBankConnections(this.selectedBankId).subscribe({
      next: (result) => {
        this.fetchBankAccountById();
        this.notificationService.open(result.message);
      },
      error: (error) => {
        if (error && error.status === 418) {
          this.utilsService.handleTeapotError(error.error);
        }
      },
    });
  }

  fetchBankAccountById() {
    this.bankAccountsGraphqlService
      .bankAccountById(this.selectedBankId.toString())
      .pipe(untilDestroyed(this))
      .subscribe((bankConnection) => {
        this.refreshLoader = false;
        this.bankConnections.update(() => bankConnection);
      });
  }
}
