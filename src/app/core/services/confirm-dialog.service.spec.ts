import {TestBed} from '@angular/core/testing';

import {ConfirmDialogService} from './confirm-dialog.service';
import {MatDialogModule} from '@angular/material';

describe('ConfirmDialogService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      MatDialogModule
    ]
  }));

  it('should be created', () => {
    const service: ConfirmDialogService = TestBed.get(ConfirmDialogService);
    expect(service).toBeTruthy();
  });
});
