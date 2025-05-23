import { Injectable } from '@angular/core';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { STORED_WIZARD_FAILED_BANK_IMPORT } from '@app/shared/constants/store.constants';
import { State } from '@app/shared/models';
import {
  ActionItemsEnum,
  ActionItemStatusType,
  BankImportForWS,
  BankImportStatusesForWS,
} from '@app/shared/models/actionItems.model';
import { ActionItemsWSResponse } from '@app/shared/models/socket.model';
import { PaymentsLoad } from '@app/store/entities/payments';
import { Store } from '@ngrx/store';
import { Message } from '@stomp/stompjs';
import { throwError } from 'rxjs';
import { RxStompService } from '../socket/rx-stomp.service';
import { ActionItemsService } from './action-items.service';
import { BankUpdateWizardService } from './bank-update-wizard.service';
import { FinApiService } from './fin-api.service';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root',
})
export class SocketService {
  constructor(
    private rxStompService: RxStompService,
    private finApiService: FinApiService,
    private actionItemsService: ActionItemsService,
    private store: Store<State>,
    private notificationService: NotificationService,
    private formWizardService: FormWizardService,
    private bankUpdateWizardService: BankUpdateWizardService,
  ) {}

  setUpWSTopicTipe(): void {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    this.rxStompService.watch('/topic/time').subscribe(() => {});
  }

  setUpWSQueueWebform(): void {
    this.rxStompService.watch('/user/queue/webForm').subscribe((message: Message) => {
      try {
        const response: { webFormUrl: string } = JSON.parse(message.body);
        this.finApiService.redirectToWebForm(response.webFormUrl);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSTopicActionItems(): void {
    this.rxStompService.watch('/topic/actionItems').subscribe((message: Message) => {
      try {
        const response: ActionItemsWSResponse = JSON.parse(message.body);
        this.setActionItemStateWithSocketResponse(response);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSQueueRenewBankLogin(): void {
    this.rxStompService.watch('/user/queue/actionItems/renewBankLogin').subscribe((message: Message) => {
      try {
        const response: ActionItemsWSResponse = JSON.parse(message.body);
        this.setActionItemStateWithSocketResponse(response);
        this.bankUpdateWizardService.openBankUpdateWizard(
          response.actionItem,
          this.actionItemsService.getAllActionitems(),
        );
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSTopicBankImport(): void {
    this.rxStompService.watch('/user/topic/bankImport').subscribe((message: Message) => {
      try {
        const response: BankImportForWS = JSON.parse(message.body);
        console.warn('debug', response);

        if (response.errorCode) {
          this.formWizardService.bankImportFailed$.next(true);
          this.notificationService.closeBankRequestNotification(true);

          if (this.formWizardService.isSavedWizardDataInStorage()) {
            this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_FAILED_BANK_IMPORT, true);
          }
          return;
        }

        switch (response.status) {
          case BankImportStatusesForWS.imported:
          case BankImportStatusesForWS.synced:
            this.store.dispatch(PaymentsLoad());
            this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_FAILED_BANK_IMPORT, false);
            this.formWizardService.banksAreImporting$.next(false);
            this.notificationService.closeBankRequestNotification(true);
            break;
          default:
            break;
        }
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  private setActionItemStateWithSocketResponse(response: ActionItemsWSResponse): void {
    if (response.type === ActionItemStatusType.created) {
      this.actionItemsService.addActionItemsInList(response.actionItem);
      this.actionItemsService.addActionItem(response.actionItem);

      // SAVE_BANK_LOGIN action item is prior than RENEW_BANK_LOGIN, so if it exists, it should be set always.
      const findSaveBankLoginActionItem = this.actionItemsService
        .getAllActionitems()
        ?.find((actionItem) => actionItem.actionItemType === ActionItemsEnum.SAVE_BANK_LOGIN);
      if (
        findSaveBankLoginActionItem &&
        response.actionItem?.actionItemType === ActionItemsEnum.RENEW_BANK_LOGIN
      ) {
        this.actionItemsService.addNotificationMessage(findSaveBankLoginActionItem);
      } else {
        this.actionItemsService.addNotificationMessage(response.actionItem);
      }
    } else if (response.type === ActionItemStatusType.resolved) {
      this.actionItemsService.deleteActionItem(response.actionItemId);
      this.actionItemsService.resolveNotificationMessage(response.actionItemId);
      this.actionItemsService.removeActionItemFromList(response.actionItemId);
    }
  }
}
