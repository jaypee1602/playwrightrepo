import {Component} from '@angular/core';
import {Observable} from 'rxjs';
import {LoaderService} from '@app/core/services';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})

export class AppComponent {

  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
  ) {
    this.isLoading$ = this.loaderService.isLoading;
  }
}
