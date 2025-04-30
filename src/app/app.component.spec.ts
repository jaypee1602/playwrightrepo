import { TestBed, waitForAsync } from '@angular/core/testing';
import { LanguageService } from '@app/shared/services/local';
import { SharedTestModule } from '@app/shared/shared.module';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { AuthConfigModule } from './auth/auth.module';
import { WINDOW_PROVIDERS } from './shared/services/local/window.service';
import { FinApiService } from './shared/services/local';
import { ToastNotificationsComponent } from '@teal-ui';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        LanguageService,
        FinApiService,
        WINDOW_PROVIDERS,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
      imports: [
        SharedTestModule.forRoot(),
        AuthConfigModule,
        ApolloTestingModule,
        ToastNotificationsComponent,
      ],
      declarations: [AppComponent],
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });
});
