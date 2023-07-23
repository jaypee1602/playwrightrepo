import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/shared/services/local';
import { UsersApiService } from '@app/shared/services/api';

describe('UsersApiService', () => {
  let service: UsersApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    });
    service = TestBed.inject(UsersApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
