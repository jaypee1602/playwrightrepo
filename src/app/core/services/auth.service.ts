import {Injectable} from '@angular/core';
import {AuthConfig, NullValidationHandler, OAuthService} from 'angular-oauth2-oidc';
import {filter} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as AuthActions from '@app/core/store/auth/auth.actions';
import {selectToken} from '@app/core/store/auth/auth.selectors';


@Injectable()
export class AuthService {

  private _decodedAccessToken: any;

  get decodedAccessToken() {
    return this._decodedAccessToken;
  }

  constructor(
    private readonly oauthService: OAuthService,
    private readonly authConfig: AuthConfig,
    private store: Store<State>
  ) {
  }

  async initAuth(): Promise<any> {
    return new Promise((resolveFn, rejectFn) => {
      // setup oauthService
      this.oauthService.configure(this.authConfig);
      this.oauthService.setStorage(localStorage);
      this.oauthService.tokenValidationHandler = new NullValidationHandler();

      // subscribe to token events
      this.oauthService.events
        .pipe(filter(e => e.type === 'token_received'))
        .subscribe(() => this.handleNewToken());

      this.oauthService.events
        .pipe(filter(e => ['session_terminated', 'session_error'].includes(e.type)))
        .subscribe(() => this.logout());

      // continue initializing app or redirect to login-page
      this.oauthService.loadDiscoveryDocumentAndLogin().then(isLoggedIn => {
        if (isLoggedIn) {
          this.handleLoggedInIfEmptyStorage();
          this.oauthService.setupAutomaticSilentRefresh();
          resolveFn();
        } else {
          this.oauthService.initCodeFlow();
          rejectFn();
        }
      });
    });
  }

  private handleNewToken() {
    this._decodedAccessToken = this.oauthService.getAccessToken();
  }

  private handleLoggedInIfEmptyStorage() {
    this.store.select(selectToken).subscribe(token => {
      if (!token) {
        this.store.dispatch(AuthActions.authSuccess({token: this.decodedAccessToken}));
      }
    });
  }

  logout() {
    this.oauthService.logOut();
  }

  hasValidIdToken() {
    return this.oauthService.hasValidIdToken();
  }

  hasValidAccessToken() {
    return this.oauthService.hasValidAccessToken();
  }

}
