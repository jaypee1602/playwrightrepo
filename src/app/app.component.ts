import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { LoaderService } from '@app/core/services';
import { LanguageService } from '@app/shared/services/language/language.service';

@Component({
  selector: 'do-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
    private languageService: LanguageService,
  ) {
    this.isLoading$ = this.loaderService.isLoading;
    this.languageService.checkCurrentLocale();
  }
}
