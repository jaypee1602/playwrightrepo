import { Injectable } from '@angular/core';
import {
  AuthConfig,
  NullValidationHandler,
  OAuthService,
} from 'angular-oauth2-oidc';
import { filter } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as AuthActions from '@app/core/store/auth/auth.actions';
import { StoreService, TenantsService } from '@app/core/services';

@Injectable()
export class AuthService {
  private _decodedAccessToken: any;

  get decodedAccessToken() {
    return this._decodedAccessToken;
  }

  constructor(
    private readonly oauthService: OAuthService,
    private readonly authConfig: AuthConfig,
    private store: Store<State>,
    private tenantsService: TenantsService,
    private storeService: StoreService,
  ) {}

  async initAuth(): Promise<any> {
    return new Promise((resolveFn, rejectFn) => {
      // setup oauthService
      this.oauthService.configure(this.authConfig);
      this.oauthService.setStorage(localStorage);
      this.oauthService.setupAutomaticSilentRefresh();
      this.oauthService.tokenValidationHandler = new NullValidationHandler();

      // subscribe to token events
      this.oauthService.events
        .pipe(filter((e) => e.type === 'token_received'))
        .subscribe(() => this.handleNewToken());

      this.oauthService.events
        .pipe(
          filter((e) =>
            ['session_terminated', 'session_error'].includes(e.type),
          ),
        )
        .subscribe(() => this.logout());

      // continue initializing app or redirect to login-page
      this.oauthService.loadDiscoveryDocumentAndLogin().then((isLoggedIn) => {
        if (isLoggedIn) {
          this.handleLoggedIn();
          resolveFn();
        } else {
          this.checkQueryParam();
          this.oauthService.refreshToken();
        }
      });
    });
  }

  private handleNewToken() {
    this._decodedAccessToken = this.oauthService.getAccessToken();
  }

  private handleLoggedIn() {
    const token = this.oauthService.getAccessToken();
    this.tenantsService
      .setTenantData(token)
      .then(() => {
        console.log('handleLoggedIn');
        return this.store.dispatch(AuthActions.authSuccess({ token }));
      })
      .catch(() => {});
  }

  checkQueryParam() {
    if (location.search) {
      const callbackUuid = location.search.split('=')[1];
      this.storeService.persist('callbackUuid', callbackUuid);
    }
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
