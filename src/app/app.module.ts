import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { APP_INITIALIZER, ErrorHandler, inject, NgModule } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { InMemoryCache } from '@apollo/client/core';
import { AuthConfigModule } from '@app/auth/auth.module';
import { DocumentsModule } from '@app/features/documents/documents.module';
import { TenantsModule } from '@app/features/tenants/tenants.module';
import { NavigationModule } from '@app/shared/components/navigation/navigation.module';
import { AdminGuard, AuthGuard, InitGuard, TenantGuard } from '@app/shared/guards';
import { LocalTenantGuard } from '@app/shared/guards/local-tenant.guard';
import { ErrorsInterceptor } from '@app/shared/interceptors/errors.interceptor';
import { OAuthModule, OAuthService } from 'angular-oauth2-oidc';
import { APOLLO_OPTIONS, provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { environment } from 'src/environments/environment';
import { faroInitializer } from '../../faro-initializer';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GlobalErrorHandler } from './auth/services/global-error-handler';
import { DashboardModule } from './features/dashboard/dashboard.module';
import { UnifiedProcessViewModule } from './features/unified-process-view/unifiedProcessView.module';
import { FormWizardModule } from './shared/components/form-wizard/form-wizard.module';
import { ManageHttpInterceptor } from './shared/interceptors/manage-http.interceptor';
import { TokenInterceptor } from './shared/interceptors/token.interceptor';
import { TracingIDInterceptor } from './shared/interceptors/tracingid.interceptor';
import { FaroService } from './shared/services/local/faro-service';
import { WINDOW_PROVIDERS } from './shared/services/local/window.service';
import { CoreModule } from './store/core.module';
import { DoNotificationComponent } from "@app/shared/components/do-notification/do-notification.component";

@NgModule({
  declarations: [AppComponent],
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
    FormWizardModule,
    DoNotificationComponent,
  ],
  providers: [
    InitGuard,
    AuthGuard,
    AdminGuard,
    TenantGuard,
    LocalTenantGuard,
    WINDOW_PROVIDERS,
    { provide: HTTP_INTERCEPTORS, useClass: TracingIDInterceptor, multi: true },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorsInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: ManageHttpInterceptor, multi: true },
    provideHttpClient(withInterceptorsFromDi()),
    provideApollo(() => {
      const httpLink = inject(HttpLink);
      return {
        cache: new InMemoryCache({
          addTypename: false,
        }),
        link: httpLink.create({
          uri: environment.api().graphqlApi,
        }),
      };
    }),
    {
      provide: APP_INITIALIZER,
      useFactory: faroInitializer,
      deps: [OAuthService, FaroService],
      multi: true,
    },
    {
      provide: ErrorHandler,
      useClass: GlobalErrorHandler,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
