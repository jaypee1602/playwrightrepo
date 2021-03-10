import { LanguageService } from '@app/shared/services/language/language.service';
import {TestBed, waitForAsync} from '@angular/core/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {AppComponent} from './app.component';
import {LoaderModule} from '@app/components/loader/loader.module';
import { SharedTestModule } from '@app/shared/shared.module';

describe('AppComponent', () => {
  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      providers: [
        LanguageService
      ],
      imports: [
        SharedTestModule.forRoot(),
        RouterTestingModule,
        LoaderModule
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });
});
