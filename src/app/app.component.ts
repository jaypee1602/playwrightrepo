import { Component, OnInit } from '@angular/core';
import {
  LoaderService,
  TasksNotificationsService,
  LanguageService,
  NotificationService,
} from '@app/shared/services/local';
import { State } from '@app/shared/models';
import { Store } from '@ngrx/store';
import { Message } from '@stomp/stompjs';
import { Observable, throwError } from 'rxjs';
import { ActionItemsFacadeService } from '@app/shared/services/facade';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { PaymentsLoad } from '@app/store/entities/payments';
import {
  ActionItem,
  ActionItemStatusType,
  ActionItemsEnum,
  BankImportStatusesForWS,
} from './shared/models/actionItems.model';
import { FinApiService } from './shared/services/local';
import { selectActionItems } from './store/action-items/action-items.selectors';
import { RxStompService } from './shared/services/socket/rx-stomp.service';

@Component({
  selector: 'do-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
    private languageService: LanguageService,
    private rxStompService: RxStompService,
    private tasksNotificationsService: TasksNotificationsService,
    private finApiService: FinApiService,
    private actionItemsService: ActionItemsFacadeService,
    private store: Store<State>,
    private notificationService: NotificationService,
    private formWizardService: FormWizardService,
  ) {
    this.isLoading$ = this.loaderService.isLoading;
    this.languageService.setCurrentLocale();
  }

  ngOnInit(): void {
    this.loadAndSetActionItems();
    this.setUpWSTopicActionItems();
    this.setUpWSQueueWebform();
    this.setUpWSTopicBankImport();
  }

  private loadAndSetActionItems(): void {
    this.store.select(selectActionItems).subscribe((actionItems: ActionItem[]) => {
      actionItems.forEach((actionItem) => {
        if (actionItem.type === ActionItemsEnum.RENEW_BANK_LOGIN) {
          this.tasksNotificationsService.checkActionItemsBankTrigger(
            actionItem,
            ActionItemStatusType.created,
          );
        }
      });
    });
    this.actionItemsService.loadActionItems();
  }

  setUpWSTopicActionItems(): void {
    this.rxStompService.watch('/topic/actionItems').subscribe((message: Message) => {
      try {
        const response: { actionItem: ActionItem; type: ActionItemStatusType } = JSON.parse(message.body);
        if (response.actionItem.type === ActionItemsEnum.RENEW_BANK_LOGIN) {
          this.tasksNotificationsService.checkActionItemsBankTrigger(response.actionItem, response.type);
        }
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSQueueWebform(): void {
    this.rxStompService.watch('/queue/webForm').subscribe((message: Message) => {
      try {
        const response: { webFormUrl: string } = JSON.parse(message.body);
        this.finApiService.redirectToWebForm(response.webFormUrl, true);
      } catch {
        throwError(() => "Response body isn't Json type");
      }
    });
  }

  setUpWSTopicBankImport(): void {
    this.rxStompService.watch('/topic/bankImport').subscribe((message: Message) => {
      try {
        const response: { internalIds: number[]; status: BankImportStatusesForWS } = JSON.parse(message.body);

        switch (response.status) {
          case BankImportStatusesForWS.imported:
          case BankImportStatusesForWS.synced:
            this.store.dispatch(PaymentsLoad());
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
}
