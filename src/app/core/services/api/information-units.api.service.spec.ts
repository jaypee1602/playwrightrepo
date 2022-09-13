import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { InformationUnitsApiService, StoreService } from '@app/core/services';

describe('InformationUnitsApiService', () => {
  let service: InformationUnitsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    });
    service = TestBed.inject(InformationUnitsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
