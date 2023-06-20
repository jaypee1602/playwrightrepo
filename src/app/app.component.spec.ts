import { TestBed, waitForAsync } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LanguageService } from '@app/shared/services/language/language.service';
import { SharedTestModule } from '@app/shared/shared.module';
import { AppComponent } from './app.component';
import { WINDOW_PROVIDERS } from './core/services/window.service';
import { FinApiService } from './shared/services/fin-api/fin-api.service';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        LanguageService,
        FinApiService,
        WINDOW_PROVIDERS,
      ],
      imports: [SharedTestModule.forRoot(), RouterTestingModule],
      declarations: [AppComponent],
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });
});
