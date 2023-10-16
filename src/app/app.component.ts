import { Component, OnInit } from '@angular/core';
import { State } from '@app/shared/models';
import { LanguageService, LoaderService, NotificationService } from '@app/shared/services/local';
import { Store } from '@ngrx/store';
import { Message } from '@stomp/stompjs';
import { Observable, throwError } from 'rxjs';
import { FormWizardService } from './shared/components/form-wizard/form-wizard.service';
import { BankImportStatusesForWS } from './shared/models/actionItems.model';
import { ActionItemsService } from './shared/services/local/action-items.service';
import { SocketService } from './shared/services/local/socket.service';
import { RxStompService } from './shared/services/socket/rx-stomp.service';
import { PaymentsLoad } from './store/entities/payments';
import {Apollo, gql} from "apollo-angular";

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
    private store: Store<State>,
    private notificationService: NotificationService,
    private formWizardService: FormWizardService,
    private actionItemsService: ActionItemsService,
    private socketService: SocketService,
    private apollo: Apollo
  ) {
    this.isLoading$ = this.loaderService.isLoading;
    this.languageService.setCurrentLocale();
  }

  ngOnInit(): void {
    this.apollo
      .watchQuery({
        query: gql`
          {
            documents(searchInput: {
            category: null
            orderBy: ID
            pageContext: {
            cursor: null
            pageOrder: Ascending
            pageSize: 20
            pageType: Next
            }
            status: null
            }) {
            edges {
               node {
               id
               }
             cursor
            }
            pageInfo {hasNextPage}
            }
          }
        `,
      })
      .valueChanges.subscribe((result: any) => {
        console.warn(result);
    });



    this.actionItemsService.loadAndSetActionItems();
    this.socketService.setUpWSTopicActionItems();
    this.socketService.setUpWSQueueWebform();
    this.socketService.setUpWSQueueRenewBankLogin();
    this.setUpWSTopicBankImport();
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
