import { AuthConfig } from 'angular-oauth2-oidc';

const baseUrl = env.KEYCLOAK_BASE_URL || 'http://localhost:28080';
const keycloakRealm = env.KEYCLOAK_REALM || 'master';


export const authConfig: AuthConfig = {
  // Url of the Identity Provider
  issuer: baseUrl + '/auth/realms/master',

  // URL of the SPA to redirect the user to after login
  redirectUri: window.location.origin,

  clientId: env.KEYCLOAK_CLIENT_ID ||  'do24test',
  dummyClientSecret: env.KEYCLOAK_CLIENT_SECRET || '107d59d3-86ac-4ad8-b4ee-b4f7759ec0b9',

  // Just needed if your auth server demands a secret. In general, this
  // is a sign that the auth server is not configured with SPAs in mind
  // and it might not enforce further best practices vital for security
  // such applications.
  // dummyClientSecret: 'secret',
  responseType: 'code',

  // set the scope for the permissions the client should request
  // The first four are defined by OIDC.
  // Important: Request offline_access to get a refresh token
  // The api scope is a usecase specific one
  scope: 'profile email offline_access',

  showDebugInformation: true,
};


export class OAuthModuleConfig {
  resourceServer: OAuthResourceServerConfig = {sendAccessToken: false};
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
