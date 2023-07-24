import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { CashBookApiService } from './cash-book.api.service';

describe('CashBookApiService', () => {
  let service: CashBookApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [LocalStoreService],
    });
    service = TestBed.inject(CashBookApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
