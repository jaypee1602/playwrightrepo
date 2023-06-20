import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthConfigModule } from '@app/auth/auth.module';
import { NavigationModule } from '@app/components/navigation/navigation.module';
import { AdminGuard, AuthGuard, InitGuard, TenantGuard } from '@app/core/guards';
import { ErrorsInterceptor } from '@app/core/interceptors/errors.interceptor';
import { DocumentsModule } from '@app/features/documents/documents.module';
import { TenantsModule } from '@app/features/tenants/tenants.module';
import {
  CompositePropagatorModule,
  JaegerHttpTracePropagatorModule,
  OpenTelemetryInterceptorModule,
  OtelColExporterModule,
} from '@jufab/opentelemetry-angular-interceptor';
import { OAuthModule } from 'angular-oauth2-oidc';
import { environment } from 'src/environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormWizardModule } from './components/form-wizard/form-wizard.module';
import { CoreModule } from './core/core.module';
import { ManageHttpInterceptor } from './core/interceptors/manage-http.interceptor';
import { TokenInterceptor } from './core/interceptors/token.interceptor';
import { TracingIDInterceptor } from './core/interceptors/tracingid.interceptor';
import { rxStompServiceFactory } from './core/services/socket/rx-stomp-service-factory';
import { RxStompService } from './core/services/socket/rx-stomp.service';
import { WINDOW_PROVIDERS } from './core/services/window.service';
import { DashboardModule } from './features/dashboard-new/dashboard.module';
import { OldDashboardModule } from './features/dashboard/dashboard.module';
import { UnifiedProcessViewModule } from './features/unifiedProcessView/unifiedProcessView.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    CoreModule,
    NavigationModule,
    DashboardModule,
    OldDashboardModule,
    DocumentsModule,
    UnifiedProcessViewModule,
    TenantsModule,
    AuthConfigModule,
    OAuthModule.forRoot(),
    MatProgressSpinnerModule,
    OpenTelemetryInterceptorModule.forRoot(environment.openTelemetryConfig),
    OtelColExporterModule,
    CompositePropagatorModule,
    JaegerHttpTracePropagatorModule,
    FormWizardModule,
  ],
  providers: [
    InitGuard,
    AuthGuard,
    AdminGuard,
    TenantGuard,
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
      provide: RxStompService,
      useFactory: rxStompServiceFactory,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
