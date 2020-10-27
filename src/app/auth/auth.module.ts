import { NgModule, APP_INITIALIZER } from '@angular/core';
import { OAuthModule, AuthConfig } from 'angular-oauth2-oidc';
import { AuthService } from '@app/core/services/auth.service';
import { authConfig, OAuthModuleConfig } from 'auth.config';


export function init_app(authService: AuthService) {
    console.log('init_app auth module');
    return () => authService.initAuth();
}

@NgModule({
  imports: [OAuthModule.forRoot() ],
  providers: [
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    OAuthModuleConfig,
    {
      provide: APP_INITIALIZER,
      useFactory: init_app,
      deps: [ AuthService ],
      multi: true
    }
  ]
})
export class AuthConfigModule { }
