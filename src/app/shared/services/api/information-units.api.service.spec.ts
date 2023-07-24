import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { InformationUnitsApiService } from '@app/shared/services/api';

describe('InformationUnitsApiService', () => {
  let service: InformationUnitsApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [LocalStoreService],
    });
    service = TestBed.inject(InformationUnitsApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
