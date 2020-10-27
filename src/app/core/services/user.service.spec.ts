import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { UtilsService } from '@app/core/services';

describe('UserService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [UtilsService],
    imports: [
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
    ]
  }));

  it('should be created', () => {
    const service: UserService = TestBed.get(UserService);
    expect(service).toBeTruthy();
  });
});
