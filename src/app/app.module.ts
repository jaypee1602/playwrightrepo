import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';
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
import {InboxModule} from './features/inbox/inbox.module';
import {UnifiedProcessViewModule} from './features/unifiedProcessView/unifiedProcessView.module';
import {MatSnackBarModule} from '@angular/material';
import {SettingsModule} from './features/settings/settings.module';
import {DashboardModule} from './features/dashboard/dashboard.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NavigationModule,
    LoginModule,
    InboxModule,
    DashboardModule,
    CoreModule,
    BrowserAnimationsModule,
    UnifiedProcessViewModule,
    MatSnackBarModule,
    SettingsModule
  ],
  providers: [
    AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
