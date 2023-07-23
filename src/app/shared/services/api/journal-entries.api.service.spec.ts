import { TestBed } from '@angular/core/testing';

import { HttpClientModule } from '@angular/common/http';
import { StoreService } from '@app/shared/services/local';
import { JournalEntriesApiService } from './journal-entries.api.service';

describe('JournalEntriesApiService', () => {
  let service: JournalEntriesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [StoreService],
    });
    service = TestBed.inject(JournalEntriesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
