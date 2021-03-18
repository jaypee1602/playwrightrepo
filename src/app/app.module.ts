import {BrowserModule} from '@angular/platform-browser';
import {NgModule, LOCALE_ID} from '@angular/core';
import {AppRoutingModule} from './app-routing.module';
import {NavigationModule} from '@app/components/navigation/navigation.module';
import {AppComponent} from './app.component';
import {CoreModule} from './core/core.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TokenInterceptor} from './core/interceptors/token.interceptor';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {AuthGuard, InitGuard, TenantGuard, AdminGuard} from '@app/core/guards';
import {UnifiedProcessViewModule} from './features/unifiedProcessView/unifiedProcessView.module';
import {DashboardModule} from './features/dashboard/dashboard.module';
import {ErrorsInterceptor} from '@app/core/interceptors/errors.interceptor';
import {DocumentsModule} from '@app/features/documents/documents.module';
import {TenantsModule} from '@app/features/tenants/tenants.module';
import {OAuthModule} from 'angular-oauth2-oidc';
import {AuthConfigModule} from '@app/auth/auth.module';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    CoreModule,
    NavigationModule,
    DashboardModule,
    DocumentsModule,
    UnifiedProcessViewModule,
    TenantsModule,
    AuthConfigModule,
    OAuthModule.forRoot(),
    MatProgressSpinnerModule,
  ],
  providers: [
    InitGuard,
    AuthGuard,
    AdminGuard,
    TenantGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorsInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    },
    {
      provide: LOCALE_ID,
      useValue: 'de'
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
