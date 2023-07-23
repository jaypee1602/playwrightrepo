import { TestBed } from '@angular/core/testing';

import { StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { AccountService } from './accounts.service';

describe('AccountService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
      ],
      providers: [],
    }),
  );

  it('should be created', () => {
    const service: AccountService = TestBed.inject(AccountService);
    expect(service).toBeTruthy();
  });
});
