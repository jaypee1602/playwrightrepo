import { Component, OnInit } from '@angular/core';
import { LoaderService, NotificationService, TasksNotificationsService } from '@app/core/services';
import { State } from '@app/core/store';
import { LanguageService } from '@app/shared/services/language/language.service';
import { Store } from '@ngrx/store';
import { Message } from '@stomp/stompjs';
import { Observable, throwError } from 'rxjs';
import { FormWizardService } from './components/form-wizard/form-wizard.service';
import { PaymentsLoad } from './core/entities/payments';
import {
  ActionItem,
  ActionItemStatusType,
  ActionItemsEnum,
  BankImportStatusesForWS,
} from './core/models/actionItems.model';
import { ActionItemsService } from './core/services/action-items.service';
import { RxStompService } from './core/services/socket/rx-stomp.service';
import { selectActionItems } from './core/store/action-items/action-items.selectors';
import { FinApiService } from './shared/services/fin-api/fin-api.service';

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
    private actionItemsService: ActionItemsService,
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
            this.store.dispatch(PaymentsLoad());
            this.formWizardService.banksAreImporting$.next(false);
            break;
          case BankImportStatusesForWS.synced:
            this.store.dispatch(PaymentsLoad());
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
