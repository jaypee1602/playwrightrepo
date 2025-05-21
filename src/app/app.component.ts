import { Component, OnInit } from '@angular/core';
import { LanguageService, LoaderService } from '@app/shared/services/local';
import { Observable } from 'rxjs';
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
    private socketService: SocketService,
  ) {
    this.languageService.init();
    this.isLoading$ = this.loaderService.isLoading;
  }

  ngOnInit(): void {
    this.socketService.setUpWSTopicActionItems();
    this.socketService.setUpWSQueueWebform();
    this.socketService.setUpWSQueueRenewBankLogin();
    this.socketService.setUpWSTopicBankImport();
    this.socketService.setUpWSTopicTipe();
  }
}
