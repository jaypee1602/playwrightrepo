import { SharedTestModule } from '@app/shared/shared.module';
import { TestBed } from '@angular/core/testing';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [
        MatSnackBarModule,
        SharedTestModule.forRoot(),
        TranslateModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: NotificationService = TestBed.inject(NotificationService);
    expect(service).toBeTruthy();
  });
});
