import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { PartnersApiService } from './partners.api.service';

describe('PartnersApiService', () => {
  let service: PartnersApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [LocalStoreService],
    });
    service = TestBed.inject(PartnersApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
