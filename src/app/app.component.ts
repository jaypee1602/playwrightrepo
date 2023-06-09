import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { LoaderService } from '@app/core/services';
import { LanguageService } from '@app/shared/services/language/language.service';
import { WebSocketService } from './core/services/web-socket.service';

@Component({
  selector: 'do-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
    private languageService: LanguageService,
    private webSocketService: WebSocketService,
  ) {
    this.isLoading$ = this.loaderService.isLoading;
    this.languageService.setCurrentLocale();
  }

  ngOnInit() {
    this.webSocketService.connect().subscribe((res) => {
      console.info(res);
    });
  }
}
