import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SharedTestModule } from '@app/shared/shared.module';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormService } from './form.service';

describe('FormService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TranslateModule.forRoot(), SharedTestModule.forRoot()],
      providers: [FormBuilder, provideHttpClient(), provideHttpClientTesting()],
    }),
  );

  it('should be created', () => {
    const service: FormService = TestBed.inject(FormService);
    expect(service).toBeTruthy();
  });
});
