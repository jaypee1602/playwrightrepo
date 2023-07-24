export interface TokenDecoded {
  exp?: number;
  iat?: number;
  auth_time?: number;
  jti?: string;
  iss?: string;
  aud?: string;
  sub?: string;
  typ?: string;
  azp?: string;
  nonce?: string;
  session_state?: string;
  acr?: string;
  'allowed-origins'?: string[];
  realm_access?: {
    roles?: string[];
  };
  resource_access?: {
    account?: {
      roles?: string[];
    };
  };
  scope?: string;
  workspace_permissions?: {
    [key: string]: string[];
  };
  email_verified?: boolean;
  preferred_username?: string;
  email?: string;
}
