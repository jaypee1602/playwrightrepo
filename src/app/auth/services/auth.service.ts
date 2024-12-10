import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { STORED_CALLBACK_UUID_KEY } from '@app/shared/constants/store.constants';
import { LocalStoreService, TenantsService } from '@app/shared/services/local';
import { FaroService } from '@app/shared/services/local/faro-service';
import { AuthConfig, NullValidationHandler, OAuthEvent, OAuthService } from 'angular-oauth2-oidc';
import { Observable } from 'rxjs';
import { filter, take, takeUntil } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import {
  INVALID_IN_STATE,
  LOGOUT,
  SESSION_ERROR,
  SESSION_TERMINATED,
  TOKEN_ERROR,
  TOKEN_RECEIVED,
} from '../constants/auth.constants';
import { SessionComponent } from '../session/session.component';
import { AuthFacadeService } from './auth-facade.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _decodedAccessToken: string;

  get decodedAccessToken(): string {
    return this._decodedAccessToken;
  }

  constructor(
    private dialog: MatDialog,
    private authConfig: AuthConfig,
    private storeService: LocalStoreService,
    private oauthService: OAuthService,
    private tenantsService: TenantsService,
    private authFacadeService: AuthFacadeService,
    private faroService: FaroService,
  ) {}

  async initAuth(): Promise<void> {
    return new Promise<void>((resolveFn) => {
      // setup oauthService
      this.oauthService.configure(this.authConfig);
      this.oauthService.setStorage(localStorage);
      this.oauthService.setupAutomaticSilentRefresh();
      this.oauthService.tokenValidationHandler = new NullValidationHandler();

      // subscribe to token events

      this.authTokenEvents().subscribe(() => this.handleNewToken());

      this.authSessionEvents().subscribe(() => ({ complete: () => this.endSession() }));

      // continue initializing app or redirect to login-page
      this.oauthService.loadDiscoveryDocumentAndLogin().then((isLoggedIn) => {
        const token = this.oauthService.getAccessToken();
        const isExpired = this.authFacadeService.isTokenExpired(token);
        if (isExpired) {
          this.endSession();
          resolveFn();
        }
        if (isLoggedIn) {
          this.handleLoggedIn();
          resolveFn();
        } else {
          this.checkQueryParam();
          this.oauthService.refreshToken();
        }
      });

      this.oauthService.events
        .pipe(
          filter((event) => [INVALID_IN_STATE].includes(event.type)),
          take(1),
        )
        .subscribe(() => {
          location.reload();
        });
    });
  }

  public logout(): void {
    this.oauthService.logOut();
  }

  public getRefreshToken(): string {
    return this.oauthService.getRefreshToken();
  }

  public hasValidIdToken(): boolean {
    return this.oauthService.hasValidIdToken();
  }

  public hasValidAccessToken(): boolean {
    return this.oauthService.hasValidAccessToken();
  }

  public openSessionExpiredDialog() {
    return this.dialog.open(SessionComponent, {
      width: '92vw',
      maxWidth: '92vw',
      height: '92vh',
      maxHeight: '92vh',
      disableClose: true,
      panelClass: ['session-modal'],
    });
  }

  public endSession(): void {
    this.authFacadeService.logoutUser();
  }

  private handleNewToken(): void {
    this._decodedAccessToken = this.oauthService.getAccessToken();
    if (environment.api().telemetry) {
      this.faroService.refreshTransportRef(this._decodedAccessToken);
    }
  }

  private handleLoggedIn(): void {
    const token = this.oauthService.getAccessToken();
    this.tenantsService.setTenantData(token).then(() => this.authFacadeService.authorizationUser(token));
  }

  private checkQueryParam(): void {
    if (window.location.search) {
      const callbackUuidParam = this.getQueryParam(STORED_CALLBACK_UUID_KEY);
      if (callbackUuidParam) {
        this.storeService.persist(STORED_CALLBACK_UUID_KEY, callbackUuidParam);
      }
    }
  }

  private getQueryParam(param: string): string {
    const paramRegExp = new RegExp(`[?&]${param}=([^&]+).*$`);
    const value = window.location.search.match(paramRegExp);
    return value === null ? '' : decodeURIComponent(value[1].replace(/\+/g, ' '));
  }

  private authSessionEvents(): Observable<OAuthEvent> {
    return this.oauthService.events.pipe(
      filter((event) => [SESSION_TERMINATED, SESSION_ERROR, TOKEN_ERROR, LOGOUT].includes(event.type)),
      take(1),
    );
  }

  private authTokenEvents(): Observable<OAuthEvent> {
    return this.oauthService.events.pipe(
      filter((event) => TOKEN_RECEIVED === event.type),
      takeUntil(this.authFacadeService.logout$),
    );
  }
}
