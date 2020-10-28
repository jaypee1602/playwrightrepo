import {BrowserModule} from '@angular/platform-browser';
import {NgModule, LOCALE_ID} from '@angular/core';
import 'hammerjs';
import {AppRoutingModule} from './app-routing.module';
import {NavigationModule} from '@app/components/navigation/navigation.module';
import {AppComponent} from './app.component';
import {CoreModule} from './core/core.module';
import {LoginModule} from './features/login/login.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {TokenInterceptor} from './core/interceptors/token.interceptor';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {AuthGuard} from './core/guards/auth.guard';
import {AdminGuard} from '@app/core/guards/admin.guard';
import {UnifiedProcessViewModule} from './features/unifiedProcessView/unifiedProcessView.module';
import {MatSnackBarModule} from '@angular/material';
import {DashboardModule} from './features/dashboard/dashboard.module';
import {ErrorsInterceptor} from '@app/core/interceptors/errors.interceptor';
import {DocumentsModule} from '@app/features/documents/documents.module';
import {LoggedInGuard} from '@app/core/guards/loggedInGuard.guard';
import {InitGuard} from '@app/core/guards/init.guard';
import {LoaderModule} from '@app/components/loader/loader.module';
import { OAuthModule } from 'angular-oauth2-oidc';
import {AuthConfigModule} from '@app/auth/auth.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    CoreModule,
    LoginModule,
    NavigationModule,
    LoaderModule,
    DashboardModule,
    DocumentsModule,
    UnifiedProcessViewModule,
    MatSnackBarModule,
    AuthConfigModule,
    OAuthModule.forRoot()
  ],
  providers: [
    InitGuard,
    AuthGuard,
    AdminGuard,
    LoggedInGuard,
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
