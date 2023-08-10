import { SharedTestModule } from '@app/shared/shared.module';
import { TestBed } from '@angular/core/testing';

import { ConfirmDialogService } from './confirm-dialog.service';

describe('ConfirmDialogService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [SharedTestModule.forRoot()],
    }),
  );

  it('should be created', () => {
    const service: ConfirmDialogService = TestBed.inject(ConfirmDialogService);
    expect(service).toBeTruthy();
  });
});
