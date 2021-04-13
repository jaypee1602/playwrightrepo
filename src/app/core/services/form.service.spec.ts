import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';

import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { FormService } from './form.service';

describe('FormService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, TranslateModule.forRoot()],
      providers: [FormBuilder],
    }),
  );

  it('should be created', () => {
    const service: FormService = TestBed.inject(FormService);
    expect(service).toBeTruthy();
  });
});
