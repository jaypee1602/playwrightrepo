import { NgModule, APP_INITIALIZER } from '@angular/core';
import { OAuthModule, AuthConfig } from 'angular-oauth2-oidc';
import { AuthService } from '@app/core/services/auth.service';
import { authConfig, OAuthModuleConfig } from 'auth.config';

export function initApp(authService: AuthService) {
  return (): Promise<void> => authService.initAuth();
}

@NgModule({
  imports: [OAuthModule.forRoot()],
  providers: [
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    OAuthModuleConfig,
    {
      provide: APP_INITIALIZER,
      useFactory: initApp,
      deps: [AuthService],
      multi: true,
    },
  ],
})
export class AuthConfigModule {}
