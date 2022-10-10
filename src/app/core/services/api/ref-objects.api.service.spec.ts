import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/core/services';
import { RefObjectsApiService } from './ref-objects.api.service';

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
