import { TestBed } from '@angular/core/testing';

import { PaymentsService } from './payments.service';
import {HttpClientModule} from '@angular/common/http';
import {StoreModule} from '@ngrx/store';
import * as fromStore from '@app/core/store';

describe('PaymentsService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [
      HttpClientModule,
      StoreModule.forRoot(fromStore.reducers, {metaReducers: fromStore.metaReducers})
    ]
  }));

  it('should be created', () => {
    const service: PaymentsService = TestBed.inject(PaymentsService);
    expect(service).toBeTruthy();
  });
});
