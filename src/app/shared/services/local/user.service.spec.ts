import { TranslateModule } from '@ngx-translate/core';
import { TestBed } from '@angular/core/testing';

import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { UtilsService, UserService } from '@app/shared/services/local';

describe('UserService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [UtilsService],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
      ],
    }),
  );

  it('should be created', () => {
    const service: UserService = TestBed.inject(UserService);
    expect(service).toBeTruthy();
  });
});
