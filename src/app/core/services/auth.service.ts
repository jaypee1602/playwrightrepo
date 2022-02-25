import { Injectable } from '@angular/core';
import { AuthConfig, NullValidationHandler, OAuthService } from 'angular-oauth2-oidc';
import { filter } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as AuthActions from '@app/core/store/auth/auth.actions';
import { StoreService, TenantsService } from '@app/core/services';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _decodedAccessToken: string;

  get decodedAccessToken(): string {
    return this._decodedAccessToken;
  }

  constructor(
    private readonly oauthService: OAuthService,
    private readonly authConfig: AuthConfig,
    private store: Store<State>,
    private tenantsService: TenantsService,
    private storeService: StoreService,
  ) {}

  async initAuth(): Promise<void> {
    return new Promise<void>((resolveFn) => {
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
        .pipe(filter((e) => ['session_terminated', 'session_error'].includes(e.type)))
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
      .then(() => this.store.dispatch(AuthActions.authSuccess({ token })));
  }

  checkQueryParam(): void {
    if (window.location.search) {
      const callbackUuidParam = this.getQueryParam(STORED_CALLBACK_UUID_KEY);
      if (callbackUuidParam) {
        this.storeService.persist(STORED_CALLBACK_UUID_KEY, callbackUuidParam);
      }
    }
  }

  getQueryParam(param: string): string {
    const paramRegExp = new RegExp(`[?&]${param}=([^&]+).*$`);
    const value = window.location.search.match(paramRegExp);
    return value === null ? '' : decodeURIComponent(value[1].replace(/\+/g, ' '));
  }

  logout(): void {
    this.oauthService.logOut();
  }

  getRefreshToken(): string {
    return this.oauthService.getRefreshToken();
  }

  hasValidIdToken(): boolean {
    return this.oauthService.hasValidIdToken();
  }

  hasValidAccessToken(): boolean {
    return this.oauthService.hasValidAccessToken();
  }
}
