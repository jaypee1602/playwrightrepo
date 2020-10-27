import {Component} from '@angular/core';
import {Observable} from 'rxjs';
import {LoaderService} from '@app/core/services';
import { OAuthService } from 'angular-oauth2-oidc';
import {authConfig} from 'auth.config';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})

export class AppComponent {

  isLoading$: Observable<boolean>;

  constructor(
    private loaderService: LoaderService,
    // private oauthService: OAuthService
  ) {
    console.log('AppComponent');
    this.isLoading$ = this.loaderService.isLoading;
    // this.oauthService.tryLogin({});
    //
    // // this.oauthService.configure(authConfig);
    // this.oauthService.loadDiscoveryDocumentAndLogin();
    //
    // this.oauthService.setupAutomaticSilentRefresh();
    //
    // // Automatically load user profile
    // this.oauthService.events
    //   .pipe(filter(e => e.type === 'token_received'))
    //   .subscribe(_ => this.oauthService.loadUserProfile());
  }

  // get idToken(): string {
  //   return this.oauthService.getIdToken();
  // }
  //
  // get accessToken(): string {
  //   return this.oauthService.getAccessToken();
  // }
  //
  // refresh() {
  //   this.oauthService.refreshToken();
  // }
}
