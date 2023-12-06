import { Component, OnInit } from '@angular/core';
import { LanguageService, LoaderService } from '@app/shared/services/local';
import { Observable } from 'rxjs';
import { ActionItemsService } from './shared/services/local/action-items.service';
import { SocketService } from './shared/services/local/socket.service';

@Component({
  selector: 'do-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
    private languageService: LanguageService,
    private actionItemsService: ActionItemsService,
    private socketService: SocketService,
  ) {
    this.isLoading$ = this.loaderService.isLoading;
    this.languageService.setCurrentLocale();
  }

  ngOnInit(): void {
    this.actionItemsService.loadAndSetActionItems();
    this.socketService.setUpWSTopicActionItems();
    this.socketService.setUpWSQueueWebform();
    this.socketService.setUpWSQueueRenewBankLogin();
    this.socketService.setUpWSTopicBankImport();
  }
}
