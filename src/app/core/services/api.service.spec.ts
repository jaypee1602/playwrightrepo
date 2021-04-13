import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/core/services/store.service';
import { ApiService } from './api.service';

describe('ApiService', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    }),
  );

  it('should be created', () => {
    const service: ApiService = TestBed.inject(ApiService);
    expect(service).toBeTruthy();
  });
});
