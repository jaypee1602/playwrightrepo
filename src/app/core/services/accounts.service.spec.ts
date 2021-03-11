import {TestBed} from '@angular/core/testing';

import {AccountService} from './accounts.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('AccountService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers}),
    ],
    providers: [
    ]
  }));

  it('should be created', () => {
    const service: AccountService = TestBed.get(AccountService);
    expect(service).toBeTruthy();
  });
});
