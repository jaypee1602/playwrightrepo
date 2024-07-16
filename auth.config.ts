// eslint-disable-next-line max-classes-per-file
import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from 'src/environments/environment';
import { Injectable } from '@angular/core';

export const authConfig: AuthConfig = {
  // Url of the Identity Provider
  issuer: `${environment.keycloak.keycloakBaseUrl}/realms/master`,

  // URL of the SPA to redirect the user to after login
  redirectUri: window.location.origin + window.location.pathname,
  preserveRequestedRoute: true,

  clientId: `${environment.keycloak.keycloakClientId}`,
  dummyClientSecret: `${environment.keycloak.keycloakClientSecret}`,

  // Just needed if your auth server demands a secret. In general, this
  // is a sign that the auth server is not configured with SPAs in mind
  // and it might not enforce further best practices vital for security
  // such applications.
  // dummyClientSecret: 'secret',
  responseType: 'code',
  requireHttps: false,

  // set the scope for the permissions the client should request
  // The first four are defined by OIDC.
  // Important: Request offline_access to get a refresh token
  // The api scope is a usecase specific one
  scope: 'profile email offline_access',

  // showDebugInformation: true,
  postLogoutRedirectUri: window.location.origin,
  sessionChecksEnabled: true,
};

@Injectable()
export class OAuthModuleConfig {
  resourceServer: OAuthResourceServerConfig = { sendAccessToken: false };
}

export class OAuthResourceServerConfig {
  /**
   * Urls for which calls should be intercepted.
   * If there is an ResourceServerErrorHandler registered, it is used for them.
   * If sendAccessToken is set to true, the access_token is send to them too.
   */
  allowedUrls?: Array<string>;

  sendAccessToken = true;

  customUrlValidation?: (url: string) => boolean;
}
