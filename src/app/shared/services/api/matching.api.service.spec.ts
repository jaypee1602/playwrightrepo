import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { MatchingApiService } from './matching.api.service';

describe('MatchingApiService', () => {
  let service: MatchingApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [LocalStoreService],
    });
    service = TestBed.inject(MatchingApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
