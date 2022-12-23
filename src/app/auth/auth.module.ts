import { NgModule, APP_INITIALIZER } from '@angular/core';
import { OAuthModule, AuthConfig } from 'angular-oauth2-oidc';
import { AuthService } from '@app/auth/services/auth.service';
import { authConfig, OAuthModuleConfig } from 'auth.config';
import { SharedModule } from '@app/shared/shared.module';
import { SessionComponent } from './session/session.component';

export function initApp(authService: AuthService) {
  return (): Promise<void> => authService.initAuth();
}

@NgModule({
  imports: [OAuthModule.forRoot(), SharedModule],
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
  declarations: [SessionComponent],
  exports: [SessionComponent],
})
export class AuthConfigModule {}
