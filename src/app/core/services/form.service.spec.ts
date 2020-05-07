import {TestBed} from '@angular/core/testing';

import {FormService} from './form.service';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';

describe('ConfirmDialogService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      ReactiveFormsModule
    ],
    providers: [
      FormBuilder
    ]
  }));

  it('should be created', () => {
    const service: FormService = TestBed.get(FormService);
    expect(service).toBeTruthy();
  });
});
