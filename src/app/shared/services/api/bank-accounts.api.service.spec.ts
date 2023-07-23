import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/shared/services/local';
import { BankAccountsApiService } from './bank-accounts.api.service';

describe('BankAccountsApiService', () => {
  let service: BankAccountsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    });
    service = TestBed.inject(BankAccountsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
