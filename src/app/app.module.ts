import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthConfigModule } from '@app/auth/auth.module';
import { NavigationModule } from '@app/shared/components/navigation/navigation.module';
import { AdminGuard, AuthGuard, InitGuard, TenantGuard } from '@app/shared/guards';
import { ErrorsInterceptor } from '@app/shared/interceptors/errors.interceptor';
import { DocumentsModule } from '@app/features/documents/documents.module';
import { TenantsModule } from '@app/features/tenants/tenants.module';
// import {
//   CompositePropagatorModule,
//   JaegerHttpTracePropagatorModule,
//   OpenTelemetryInterceptorModule,
//   OtelColExporterModule,
// } from '@jufab/opentelemetry-angular-interceptor';
import { OAuthModule } from 'angular-oauth2-oidc';
import { environment } from 'src/environments/environment';
import { LocalTenantGuard } from '@app/shared/guards/local-tenant.guard';
import { ApolloModule, APOLLO_OPTIONS } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormWizardModule } from './shared/components/form-wizard/form-wizard.module';
import { CoreModule } from './store/core.module';
import { ManageHttpInterceptor } from './shared/interceptors/manage-http.interceptor';
import { TokenInterceptor } from './shared/interceptors/token.interceptor';
import { TracingIDInterceptor } from './shared/interceptors/tracingid.interceptor';
import { WINDOW_PROVIDERS } from './shared/services/local/window.service';
import { DashboardModule } from './features/dashboard/dashboard.module';
import { UnifiedProcessViewModule } from './features/unified-process-view/unifiedProcessView.module';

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
    // OpenTelemetryInterceptorModule.forRoot(environment.openTelemetryConfig),
    // OtelColExporterModule,
    // CompositePropagatorModule,
    // JaegerHttpTracePropagatorModule,
    FormWizardModule,
    ApolloModule,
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
    {
      provide: APOLLO_OPTIONS,
      useFactory(httpLink: HttpLink) {
        return {
          cache: new InMemoryCache({
            addTypename: false,
          }),
          link: httpLink.create({
            uri: environment.api().graphqlApi,
          }),
        };
      },
      deps: [HttpLink],
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
