import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/shared/services/local';
import { RefObjectsApiService } from '@app/shared/services/api';

describe('RefObjectsApiService', () => {
  let service: RefObjectsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    });
    service = TestBed.inject(RefObjectsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
